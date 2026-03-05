import microbit
import time
import struct
from micropython import const


__version__ = "1.0.0"


DEFAULT_I2C_ADDRESS: int = const(0x16)

MOTOR_NUM: int = const(4)

# 电机处于空闲状态
STATE_IDLE: int = const(0)
# 电机处于PWM占空比模式运行
STATE_RUNNING_WITH_PWM_DUTY: int = const(1)
# 电机处于速度模式运行
STATE_RUNNING_WITH_SPEED: int = const(2)
# 电机正在执行位置闭环运动，向目标位置运行中
STATE_RUNNING_TO_POSITION: int = const(3)
# 电机到达目标位置状态
STATE_REACHED_POSITION: int = const(4)


# 表示电机正转时A相领先于B相
PHASE_RELATION_A_PHASE_LEADS: int = const(0)
# 表示电机正转时B相领先于A相
PHASE_RELATION_B_PHASE_LEADS: int = const(1)

_CMD_SETUP: int = const(1)
_CMD_RESET: int = const(2)
_CMD_SET_SPEED_PID_P: int = const(3)
_CMD_SET_SPEED_PID_I: int = const(4)
_CMD_SET_SPEED_PID_D: int = const(5)
_CMD_SET_POSITION_PID_P: int = const(6)
_CMD_SET_POSITION_PID_I: int = const(7)
_CMD_SET_POSITION_PID_D: int = const(8)
_CMD_SET_POSITION: int = const(9)
_CMD_SET_PULSE_COUNT: int = const(10)
_CMD_STOP: int = const(11)
_CMD_RUN_PWM_DUTY: int = const(12)
_CMD_RUN_SPEED: int = const(13)
_CMD_MOVE_TO: int = const(14)
_CMD_MOVE: int = const(15)

_MEM_ADDR_DEVICE_ID: int = const(0x00)
_MEM_ADDR_MAJOR_VERSION: int = const(0x01)
_MEM_ADDR_MINOR_VERSION: int = const(0x02)
_MEM_ADDR_PATCH_VERSION: int = const(0x03)
_MEM_ADDR_NAME: int = const(0x04)
_MEM_ADDR_COMMAND_TYPE: int = const(0x11)
_MEM_ADDR_COMMAND_INDEX: int = const(0x12)
_MEM_ADDR_COMMAND_PARAM: int = const(0x13)
_MEM_ADDR_COMMAND_EXECUTE: int = const(0x23)

_MEM_ADDR_STATE: int = const(0x24)
_MEM_ADDR_SPEED_P: int = const(0x26)
_MEM_ADDR_SPEED_I: int = const(0x28)
_MEM_ADDR_SPEED_D: int = const(0x2A)
_MEM_ADDR_POSITION_P: int = const(0x2C)
_MEM_ADDR_POSITION_I: int = const(0x2E)
_MEM_ADDR_POSITION_D: int = const(0x30)
_MEM_ADDR_SPEED: int = const(0x34)
_MEM_ADDR_POSITION: int = const(0x38)
_MEM_ADDR_PULSE_COUNT: int = const(0x3C)
_MEM_ADDR_PWM_DUTY: int = const(0x40)

_MOTOR_STATE_OFFSET: int = const(0x20)


class Md40:
    def __init__(self, address=DEFAULT_I2C_ADDRESS):
        # micro:bit I2C默认使用固定引脚，无需指定
        # 初始化I2C，设置频率为400kHz
        microbit.i2c.init(freq=400000)
        self._i2c = microbit.i2c
        self._i2c_address = address


class Md40Motor:

    def __init__(self, md40, index=0):
        self._i2c = md40._i2c
        self._index = index
        self._i2c_address = md40._i2c_address
        self.reset()
    
    def _write_reg(self, reg, data):
        """ 写入寄存器数据 """
        buffer = bytes([reg]) + data
        self._i2c.write(self._i2c_address, buffer)
        
    def _read_reg(self, reg, length):
        """ 读取寄存器数据 """
        self._i2c.write(self._i2c_address, bytes([reg]))
        return self._i2c.read(self._i2c_address, length)
        
    def _execute_command(self):
        """ 执行命令 """
        self._write_reg(_MEM_ADDR_COMMAND_EXECUTE, bytes([0x01]))
        self._wait_command_emptied()

    def _wait_command_emptied(self):
        """ 等待命令被腾空 """
        while True:
            try:
                result = self._read_reg(_MEM_ADDR_COMMAND_EXECUTE, 1)[0]
                if result == 0:
                    break
            except OSError:
                # 处理可能的I2C错误，如设备未响应
                pass
            time.sleep(0.002)

    def reset(self):
        """ 重置电机 """
        self._wait_command_emptied()
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, bytes([_CMD_RESET, self._index]))
        self._execute_command()

    def setup_encoder_mode(self, ppr, reduction_ration, phase_relation):
        """ 设置电机为编码器模式
        :params ppr 每转脉冲数
        :params reduction_ration 减速比
        :params phase_relation 相位关系,电机正转时，A相领先=0，B相领先=1
        """
        self._wait_command_emptied()
        data = struct.pack("<BBHHB", _CMD_SETUP, self._index, ppr, reduction_ration, phase_relation)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def setup_dc_mode(self):
        """ 设置电机为直流模式 """
        self._wait_command_emptied()
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, bytes([_CMD_SETUP, self._index, 0, 0, 0]))
        self._execute_command()

    @property
    def speed_pid_p(self):
        mem_addr = _MEM_ADDR_SPEED_P + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100.0

    @speed_pid_p.setter
    def speed_pid_p(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_SPEED_PID_P, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def speed_pid_i(self):
        mem_addr = _MEM_ADDR_SPEED_I + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100.0

    @speed_pid_i.setter
    def speed_pid_i(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_SPEED_PID_I, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def speed_pid_d(self):
        mem_addr = _MEM_ADDR_SPEED_D + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100.0

    @speed_pid_d.setter
    def speed_pid_d(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_SPEED_PID_D, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def position_pid_p(self):
        mem_addr = _MEM_ADDR_POSITION_P + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100.0

    @position_pid_p.setter
    def position_pid_p(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_POSITION_PID_P, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def position_pid_i(self):
        mem_addr = _MEM_ADDR_POSITION_I + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100

    @position_pid_i.setter
    def position_pid_i(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_POSITION_PID_I, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def position_pid_d(self):
        mem_addr = _MEM_ADDR_POSITION_D + self._index * _MOTOR_STATE_OFFSET
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<H", data)[0] / 100

    @position_pid_d.setter
    def position_pid_d(self, value):
        self._wait_command_emptied()
        data = struct.pack("<BBH", _CMD_SET_POSITION_PID_D, self._index, int(value * 100))
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def set_current_position(self, position):
        self._wait_command_emptied()
        data = struct.pack("<BBI", _CMD_SET_POSITION, self._index, position)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def set_pulse_count(self, pulse_count):
        self._wait_command_emptied()
        data = struct.pack("<BBI", _CMD_SET_PULSE_COUNT, self._index, pulse_count)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def stop(self):
        """ 电机停止运行 """
        self._wait_command_emptied()
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, bytes([_CMD_STOP, self._index]))
        self._execute_command()

    def run_speed(self, rpm):
        """ 让电机以指定转速运行

        :params rpm 每分钟转速
        """
        
        self._wait_command_emptied()
        data = struct.pack("<BBi", _CMD_RUN_SPEED, self._index, rpm)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def run_pwm_duty(self, pwm_duty, clockwise=True):
        """ PWM驱动编码电机
        :params pwm_duty 最小值650, 最大值1023
        """
        if not clockwise:
            pwm_duty = 0 - pwm_duty
        self._wait_command_emptied()
        data = struct.pack("<BBh", _CMD_RUN_PWM_DUTY, self._index, pwm_duty)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def move_to(self, position, speed):
        """ 电机以指定速度转动绝对角度（单位度） """
        self._wait_command_emptied()
        data = struct.pack("<BBii", _CMD_MOVE_TO, self._index, position, speed)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    def move(self, offset, speed):
        """ 电机以指定速度转动相对角度（单位度） """
        self._wait_command_emptied()
        data = struct.pack("<BBii", _CMD_MOVE, self._index, offset, speed)
        self._write_reg(_MEM_ADDR_COMMAND_TYPE, data)
        self._execute_command()

    @property
    def state(self):
        """ 获取电机当前状态，
        0=电机处于空闲状态
        1=电机处于PWM占空比模式运行
        2=电机处于速度模式运行
        3=表示电机正在执行位置闭环运动，向目标位置运行中
        4=表示电机到达目标位置状态
        """
        mem_addr = _MEM_ADDR_STATE + self._index * _MOTOR_STATE_OFFSET
        self._write_reg(mem_addr, b"\x00")
        return self._read_reg(mem_addr, 1)[0]

    @property
    def speed(self):
        """ 获取电机输出轴当前的转速（RPM）。正数代表正转，负数代表反转。实测7.4v最大速度133 """
        mem_addr = _MEM_ADDR_SPEED + self._index * _MOTOR_STATE_OFFSET
        self._write_reg(mem_addr, b"\x00")
        data = self._read_reg(mem_addr, 4)
        return struct.unpack("<i", data)[0]

    @property
    def position(self):
        """ 获取电机输出轴的位置值，单位为角度(°)。（电机输出轴累计角度值，例如：360度表示正转1整圈，-360度表示反转一整圈） """
        mem_addr = _MEM_ADDR_POSITION + self._index * _MOTOR_STATE_OFFSET
        self._write_reg(mem_addr, b"\x00")
        data = self._read_reg(mem_addr, 4)
        return struct.unpack("<i", data)[0]

    @property
    def pulse_count(self):
        """ 获取电机当前的编码器脉冲计数. 该计数值是在A相下降沿的时候计数，如果是正转会加一，反转则减一。 """
        mem_addr = _MEM_ADDR_PULSE_COUNT + self._index * _MOTOR_STATE_OFFSET
        self._write_reg(mem_addr, b"\x00")
        data = self._read_reg(mem_addr, 4)
        return struct.unpack("<i", data)[0]

    @property
    def pwm_duty(self):
        """ 获取电机当前的PWM占空比。正数代表正转，负数代表反转。 """
        mem_addr = _MEM_ADDR_PWM_DUTY + self._index * _MOTOR_STATE_OFFSET
        self._write_reg(mem_addr, b"\x00")
        data = self._read_reg(mem_addr, 2)
        return struct.unpack("<h", data)[0]


# 测试代码，使用前请注释掉
if __name__ == "__main__":
    md40 = Md40(0x16)
    m1 = Md40Motor(md40, index=0)
    m1.setup_encoder_mode(ppr=12, reduction_ration=90, phase_relation=1)

    # m1.run_speed(100)
    # time.sleep(1)
    # print(m1.speed)
    # print(m1.state)

    # m1.run_pwm_duty(1023)
    # print(m1.speed)
    # time.sleep(1)
    # m1.stop()
    # time.sleep(2)
    # m1.run_pwm_duty(1023)
    # time.sleep(2)
    # print(m1.position)
    # m1.stop()

    # m1.move_to(360, 1000)
    # time.sleep(2)
    # m1.move_to(0, 1000)

    m1.move(360, 1000)
    time.sleep(2)
    m1.move(360, 1000)

