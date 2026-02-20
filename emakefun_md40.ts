//% weight=100 color=#2494F4 icon="\uf005" block="Emakefun"
//% subcategory="MD40"
namespace emakefun {
    let md40Addr = 0x16; // 默认I2C地址
    
    // 常量定义
    const kCommandType = 0x11;
    const kCommandIndex = 0x12;
    const kCommandParam = 0x13;
    const kCommandExecute = 0x23;
    const kMotorStateOffset = 0x20;
    
    // 命令定义
    const kSetup = 0x01;
    const kReset = 0x02;
    const kSetSpeedPidP = 0x03;
    const kSetSpeedPidI = 0x04;
    const kSetSpeedPidD = 0x05;
    const kSetPositionPidP = 0x06;
    const kSetPositionPidI = 0x07;
    const kSetPositionPidD = 0x08;
    const kSetPosition = 0x09;
    const kSetPulseCount = 0x0A;
    const kStop = 0x0B;
    const kRunPwmDuty = 0x0C;
    const kRunSpeed = 0x0D;
    const kMoveTo = 0x0E;
    const kMove = 0x0F;
    
    // 寄存器地址
    const kState = 0x24;
    const kSpeedP = 0x26;
    const kSpeedI = 0x28;
    const kSpeedD = 0x2A;
    const kPositionP = 0x2C;
    const kPositionI = 0x2E;
    const kPositionD = 0x30;
    const kSpeed = 0x34;
    const kPosition = 0x38;
    const kPulseCount = 0x3C;
    const kPwmDuty = 0x40;


    class Md40Motor extends I2cDevice {
        private readonly _index: number = undefined
        
        constructor(i2c_address: number = md40Addr, index: number = 0) {
            super(i2c_address);
            this._index = index;
            this.reset();
        }

        /** 写入寄存器数据 */
        _writeReg(reg: number, data: any): void {
            this.i2cWrite([reg, data]);
        }
        
        /** 读取寄存器数据 */
        _readReg(reg: number, length: number): number[] {
            this.i2cWrite([reg]);
            return this.i2cRead(length);
        }
        
        /** 执行命令 */
        _executeCommand(): void {
            this._writeReg(kCommandExecute, [0x01]);
            this._waitCommandEmptied();
        }

        /** 等待命令被腾空 */
        _waitCommandEmptied(): void {
            while (true) {
                const result = this._readReg(kCommandExecute, 1)[0];
                if (result === 0) {
                    break;
                }
            }
        }

        /** 重置电机 */
        reset(): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, [kReset, this._index]);
            this._executeCommand();
        }

        /**
         * 设置电机为编码器模式
         * @param ppr 每转脉冲数
         * @param reduction_ration 减速比
         * @param phase_relation 相位关系, 电机正转时，A相领先 = 0，B相领先 = 1
         */
        setupEncoderMode(ppr: number, reduction_ration: number, phase_relation: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBHHB", [kSetup, this._index, ppr, reduction_ration, phase_relation]));
            this._executeCommand();
        }

        /** 设置电机为直流模式 */
        setupDcMode(): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, [kSetup, this._index, 0, 0, 0]);
            this._executeCommand();
        }

        get_speed_pid_p(): number {
            const mem_addr = kSpeedP + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_speed_pid_p(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetSpeedPidP, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        get_speed_pid_i(): number {
            const mem_addr = kSpeedI + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_speed_pid_i(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetSpeedPidI, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        get_speed_pid_d(): number {
            const mem_addr = kSpeedD + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_speed_pid_d(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetSpeedPidD, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        get_position_pid_p(): number {
            const mem_addr = kPositionP + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_position_pid_p(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetPositionPidP, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        get_position_pid_i(): number {
            const mem_addr = kPositionI + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_position_pid_i(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetPositionPidI, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        get_position_pid_d(): number {
            const mem_addr = kPositionD + this._index * kMotorStateOffset
            const data = this._readReg(mem_addr, 2)
            return Buffer.fromArray(data).unpack("<H")[0] / 100.0
        }

        set_position_pid_d(value: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBH", [kSetPositionPidD, this._index, Math.round(value * 100)]));
            this._executeCommand();
        }

        set_current_position(position: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBI", [kSetPosition, this._index, position]));
            this._executeCommand();
        }

        set_pulse_count(pulse_count: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBI", [kSetPulseCount, this._index, pulse_count]));
            this._executeCommand();
        }

        /** 电机停止运行 */
        stop(): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, [kStop, this._index]);
            this._executeCommand();
        }

        /**
         * 让电机以指定转速运行
         * @param rpm 每分钟转速
         */
        run_speed(rpm: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBi", [kRunSpeed, this._index, rpm]));
            this._executeCommand();
        }
        /**
         * PWM驱动编码电机
         * @param pwm_duty 最小值650, 最大值1023
         * @param clockwise 是否顺时针旋转，默认顺时针
         */
        run_pwm_duty(pwm_duty: number, clockwise: boolean = true): void {
            if (!clockwise) {
                pwm_duty = 0 - pwm_duty;
            }
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBh", [kRunPwmDuty, this._index, pwm_duty]));
            this._executeCommand();
        }

        /**
         * 电机以指定速度转动绝对角度（单位度）
         * @param position 目标位置，单位度
         * @param speed 目标速度，单位RPM
         */
        move_to(position: number, speed: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBii", [kMoveTo, this._index, position, speed]));
            this._executeCommand();
        }

        /**
         * 电机以指定速度转动相对角度（单位度）
         * @param offset 目标位置偏移量，单位度
         * @param speed 目标速度，单位RPM
         */
        move(offset: number, speed: number): void {
            this._waitCommandEmptied();
            this._writeReg(kCommandType, Buffer.pack("<BBii", [kMove, this._index, offset, speed]));
            this._executeCommand();
        }

        /**
         * 获取电机当前状态
         * 
         * 0=电机处于空闲状态
         * 1=电机处于PWM占空比模式运行
         * 2=电机处于速度模式运行
         * 3=表示电机正在执行位置闭环运动，向目标位置运行中
         * 4=表示电机到达目标位置状态
         * 
         * @returns 电机状态码
         */
        get_state(): number {
            const mem_addr = kState + this._index * kMotorStateOffset;
            this._writeReg(mem_addr, [0x00]);
            const data = this._readReg(mem_addr, 1);
            return Buffer.fromArray(data).unpack("<B")[0];
        }

        is_state(state_name: D_STATE): boolean {
            return this.get_state() === state_name;
        }

        /**
         * 获取电机输出轴当前的转速（RPM）。正数代表正转，负数代表反转。实测7.4v最大速度133RPM
         */
        get_speed(): number {
            const mem_addr = kSpeed + this._index * kMotorStateOffset;
            this._writeReg(mem_addr, [0x00]);
            const data = this._readReg(mem_addr, 4);
            return Buffer.fromArray(data).unpack("<i")[0];
        }

        /**
         * 获取电机输出轴的位置值，单位为角度(°)。（电机输出轴累计角度值，例如：360度表示正转1整圈，-360度表示反转一整圈）
         */
        get_position(): number {
            const mem_addr = kPosition + this._index * kMotorStateOffset;
            this._writeReg(mem_addr, [0x00]);
            const data = this._readReg(mem_addr, 4);
            return Buffer.fromArray(data).unpack("<i")[0];
        }

        /**
         * 获取电机当前的编码器脉冲计数. 该计数值是在A相下降沿的时候计数，如果是正转会加一，反转则减一。
         */
        get_pulse_count(): number {
            const mem_addr = kPulseCount + this._index * kMotorStateOffset;
            this._writeReg(mem_addr, [0x00]);
            const data = this._readReg(mem_addr, 4);
            return Buffer.fromArray(data).unpack("<i")[0];
        }

        /**
         * 获取电机当前的PWM占空比。正数代表正转，负数代表反转。
         */
        get_pwm_duty(): number {
            const mem_addr = kPwmDuty + this._index * kMotorStateOffset;
            this._writeReg(mem_addr, [0x00]);
            const data = this._readReg(mem_addr, 2);
            return Buffer.fromArray(data).unpack("<h")[0];
        }
    }

    // 枚举定义
    export enum E_ALL_VARS {
        //% block="全部"
        all,
        //% block="E0"
        e0,
        //% block="E1"
        e1,
        //% block="E2"
        e2,
        //% block="E3"
        e3,
    }

    export enum E_VARS {
        //% block="E0"
        e0,
        //% block="E1"
        e1,
        //% block="E2"
        e2,
        //% block="E3"
        e3,
    }

    export enum D_ALL_VARS {
        //% block="全部"
        all,
        //% block="M0"
        m0,
        //% block="M1"
        m1,
        //% block="M2"
        m2,
        //% block="M3"
        m3,
    }

    export enum D_VARS {
        //% block="M0"
        m0,
        //% block="M1"
        m1,
        //% block="M2"
        m2,
        //% block="M3"
        m3,
    }

    export enum CLOCKWISEE {
        //% block="正转"
        True,
        //% block="反转"
        False
    }

    export enum PHASE_RELATIONS {
        //% block="A"
        A_LEAD,
        //% block="B"
        B_LEAD,
    }

    export enum D_STATE {
        //% block="空闲"
        FREE,
        //% block="运行"
        RUNNING,
        //% block="完成"
        COMPLETED,
    }

    export enum PID_OPTIONS {
        P,
        I,
        D,
    }

    
    let g_md40: Md40Motor[] = [];
    let global_mode: string[] = ["encoder", "encoder", "encoder", "encoder"];
    let global_ppr: number[] = [12, 12, 12, 12];
    let global_reduction_ration: number[] = [90, 90, 90, 90];
    let global_phase_relation: PHASE_RELATIONS[] = [PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD];

    //% blockId="md40_init" block="初始I2C地址$addr" 
    //% addr.defl="0x16"
    //% weight=99
    //% inlineInputMode=inline
    //% color="#009900"
    //% subcategory="MD40"
    export function md40_init(addr: string) {
        const md40Addr = parseInt(addr, 16);
        g_md40.push(new Md40Motor(md40Addr, 0));
        g_md40.push(new Md40Motor(md40Addr, 1));
        g_md40.push(new Md40Motor(md40Addr, 2));
        g_md40.push(new Md40Motor(md40Addr, 3));

        global_mode = ["encoder", "encoder", "encoder", "encoder"];
        global_ppr = [12, 12, 12, 12];
        global_reduction_ration = [90, 90, 90, 90];
        global_phase_relation = [PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD, PHASE_RELATIONS.A_LEAD];
    }


    //% blockId="md40_motor_init_encoder"
    //% block="初始|$v|编码电机减速比|$reduction_ration|$ppr|脉冲/转|$phase_relation|相领先"
    //% v.options="E_ALL_VARS" v.defl="E_ALL_VARS.all"
    //% ppr.min=12 ppr.max=24 ppr.defl=12
    //% reduction_ration.min=1 reduction_ration.max=180 reduction_ration.defl=90
    //% phase_relation.options="PHASE_RELATIONS" phase_relation.defl="PHASE_RELATIONS.A_LEAD"
    //% weight=97
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_motor_init_encoder(v: E_ALL_VARS, ppr: number, reduction_ration: number, phase_relation: PHASE_RELATIONS) {
        if (!g_md40 || g_md40.length === 0) return;

        let phase = phase_relation === PHASE_RELATIONS.A_LEAD ? 0 : 1;
        if (v === E_ALL_VARS.all) {
            global_mode[0] = "encoder";
            global_mode[1] = "encoder";
            global_mode[2] = "encoder";
            global_mode[3] = "encoder";

            global_ppr[0] = ppr;
            global_ppr[1] = ppr;
            global_ppr[2] = ppr;
            global_ppr[3] = ppr;

            global_reduction_ration[0] = reduction_ration;
            global_reduction_ration[1] = reduction_ration;
            global_reduction_ration[2] = reduction_ration;
            global_reduction_ration[3] = reduction_ration;

            global_phase_relation[0] = phase_relation;
            global_phase_relation[1] = phase_relation;
            global_phase_relation[2] = phase_relation;
            global_phase_relation[3] = phase_relation;

            g_md40[0].setupEncoderMode(ppr, reduction_ration, phase);
            g_md40[1].setupEncoderMode(ppr, reduction_ration, phase);
            g_md40[2].setupEncoderMode(ppr, reduction_ration, phase);
            g_md40[3].setupEncoderMode(ppr, reduction_ration, phase);
        } else if (v === E_ALL_VARS.e0) {
            global_mode[0] = "encoder";
            global_ppr[0] = ppr;
            global_reduction_ration[0] = reduction_ration;
            global_phase_relation[0] = phase_relation;

            g_md40[0].setupEncoderMode(ppr, reduction_ration, phase);
        } else if (v === E_ALL_VARS.e1) {
            global_mode[1] = "encoder";
            global_ppr[1] = ppr;
            global_reduction_ration[1] = reduction_ration;
            global_phase_relation[1] = phase_relation;

            g_md40[1].setupEncoderMode(ppr, reduction_ration, phase);
        } else if (v === E_ALL_VARS.e2) {
            global_mode[2] = "encoder";
            global_ppr[2] = ppr;
            global_reduction_ration[2] = reduction_ration;
            global_phase_relation[2] = phase_relation;

            g_md40[2].setupEncoderMode(ppr, reduction_ration, phase);
        } else if (v === E_ALL_VARS.e3) {
            global_mode[3] = "encoder";
            global_ppr[3] = ppr;
            global_reduction_ration[3] = reduction_ration;
            global_phase_relation[3] = phase_relation;

            g_md40[3].setupEncoderMode(ppr, reduction_ration, phase);
        }
    }

    //% blockId="md40_encoder_run_pwm_duty"
    //% block="将|$v|编码电机|$dir|速度设为|$speed|\\%"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% speed.min=0 speed.max=100 speed.defl=100
    //% dir.options="CLOCKWISEE" dir.defl="CLOCKWISEE.True"
    //% weight=96
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_encoder_run_pwm_duty(v: E_VARS, speed: number, dir: CLOCKWISEE) {
        if (!g_md40 || g_md40.length === 0) return;
        speed = Math.round(speed * 1023 / 100);
        if (v === E_VARS.e0) {
            g_md40[0].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === E_VARS.e1) {
            g_md40[1].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === E_VARS.e2) {
            g_md40[2].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === E_VARS.e3) {
            g_md40[3].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        }
    }

    //% blockId="md40_run_speed"
    //% block="将|$v|编码电机|$dir|速度设为|$speed|RPM"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% speed.min=0 speed.max=100 speed.defl=100
    //% dir.options="CLOCKWISEE" dir.defl="CLOCKWISEE.True"
    //% weight=95
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_run_speed(v: E_VARS, speed: number, dir: CLOCKWISEE) {
        if (!g_md40 || g_md40.length === 0) return;
        let realSpeed = dir === CLOCKWISEE.True ? speed : -speed;
        if (v === E_VARS.e0) {
            g_md40[0].run_speed(realSpeed);
        } else if (v === E_VARS.e1) {
            g_md40[1].run_speed(realSpeed);
        } else if (v === E_VARS.e2) {
            g_md40[2].run_speed(realSpeed);
        } else if (v === E_VARS.e3) {
            g_md40[3].run_speed(realSpeed);
        }
    }

    //% blockId="md40_move"
    //% block="将|$v|编码电机以|$speed|RPM速度转|$angle|°"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% dir.options="CLOCKWISEE" dir.defl="CLOCKWISEE.True"
    //% speed.min=0 speed.max=100 speed.defl=100
    //% angle.defl=15
    //% weight=93
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_move(v: E_VARS, speed: number, angle: number) {
        if (!g_md40 || g_md40.length === 0) return;
        if (v === E_VARS.e0) {
            g_md40[0].move(angle, speed);
        } else if (v === E_VARS.e1) {
            g_md40[1].move(angle, speed);
        } else if (v === E_VARS.e2) {
            g_md40[2].move(angle, speed);
        } else if (v === E_VARS.e3) {
            g_md40[3].move(angle, speed);
        }
    }

    //% blockId="md40_move_to"
    //% block="将|$v|编码电机以|$speed|RPM速度转到|$angle|°"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% speed.min=0 speed.max=100 speed.defl=100
    //% angle.defl=90
    //% weight=92
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_move_to(v: E_VARS, speed: number, angle: number) {
        if (!g_md40 || g_md40.length === 0) return;
        if (v === E_VARS.e0) {
            g_md40[0].move_to(angle, speed);
        } else if (v === E_VARS.e1) {
            g_md40[1].move_to(angle, speed);
        } else if (v === E_VARS.e2) {
            g_md40[2].move_to(angle, speed);
        } else if (v === E_VARS.e3) {
            g_md40[3].move_to(angle, speed);
        }
    }

    //% blockId="md40_reset"
    //% block="重置|$v|编码电机"
    //% v.options="E_ALL_VARS" v.defl="E_ALL_VARS.all"
    //% weight=91
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_reset(v: E_ALL_VARS) {
        if (!g_md40 || g_md40.length === 0) return;
        if (v === E_ALL_VARS.all) {
            g_md40[0].reset();
            g_md40[1].reset();
            g_md40[2].reset();
            g_md40[3].reset();

            if (global_mode[0] === "encoder") {
                g_md40[0].setupEncoderMode(global_ppr[0], global_reduction_ration[0], global_phase_relation[0]);
            } else {
                g_md40[0].setupDcMode();
            }
            if (global_mode[1] === "encoder") {
                g_md40[1].setupEncoderMode(global_ppr[1], global_reduction_ration[1], global_phase_relation[1]);
            } else {
                g_md40[1].setupDcMode();
            }
            if (global_mode[2] === "encoder") {
                g_md40[2].setupEncoderMode(global_ppr[2], global_reduction_ration[2], global_phase_relation[2]);
            } else {
                g_md40[2].setupDcMode();
            }
            if (global_mode[3] === "encoder") {
                g_md40[3].setupEncoderMode(global_ppr[3], global_reduction_ration[3], global_phase_relation[3]);
            } else {
                g_md40[3].setupDcMode();
            }
        } else if (v === E_ALL_VARS.e0) {
            g_md40[0].reset();

            if (global_mode[0] === "encoder") {
                g_md40[0].setupEncoderMode(global_ppr[0], global_reduction_ration[0], global_phase_relation[0]);
            } else {
                g_md40[0].setupDcMode();
            }
        } else if (v === E_ALL_VARS.e1) {
            g_md40[1].reset();

            if (global_mode[1] === "encoder") {
                g_md40[1].setupEncoderMode(global_ppr[1], global_reduction_ration[1], global_phase_relation[1]);
            } else {
                g_md40[1].setupDcMode();
            }
        } else if (v === E_ALL_VARS.e2) {
            g_md40[2].reset();

            if (global_mode[2] === "encoder") {
                g_md40[2].setupEncoderMode(global_ppr[2], global_reduction_ration[2], global_phase_relation[2]);
            } else {
                g_md40[2].setupDcMode();
            }
        } else if (v === E_ALL_VARS.e3) {
            g_md40[3].reset();

            if (global_mode[3] === "encoder") {
                g_md40[3].setupEncoderMode(global_ppr[3], global_reduction_ration[3], global_phase_relation[3]);
            } else {
                g_md40[3].setupDcMode();
            }
        }
    }

    //% blockId="md40_encoder_stop"
    //% block="停止|$v|编码电机"
    //% v.options="E_ALL_VARS" v.defl="E_ALL_VARS.all"
    //% weight=90
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_encoder_stop(v: E_ALL_VARS) {
        if (!g_md40 || g_md40.length === 0) return;
        if (v === E_ALL_VARS.all) {
            g_md40[0].stop();
            g_md40[1].stop();
            g_md40[2].stop();
            g_md40[3].stop();
        } else {
            if (v === E_ALL_VARS.e0) {
                g_md40[0].stop();
            } else if (v === E_ALL_VARS.e1) {
                g_md40[1].stop();
            } else if (v === E_ALL_VARS.e2) {
                g_md40[2].stop();
            } else if (v === E_ALL_VARS.e3) {
                g_md40[3].stop();
            }
        }
    }

    //% blockId="md40_set_position_pid"
    //% block="将|$v|编码电机角度PID设为|P:|$p|I:|$i|D:|$d"
    //% v.options="E_ALL_VARS" v.defl="E_ALL_VARS.all"
    //% p.min=0 p.max=10 p.defl=10
    //% i.min=0 i.max=5 i.defl=1
    //% d.min=0 d.max=2 d.defl=1
    //% weight=89
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_set_position_pid(v: E_ALL_VARS, p: number, i: number, d: number) {
        if (!g_md40 || g_md40.length === 0) return;

        let pValue = Math.round(p * 100);
        let iValue = Math.round(i * 100);
        let dValue = Math.round(d * 100);
        
        if (v === E_ALL_VARS.all) {
            g_md40[0].set_position_pid_p(pValue);
            g_md40[0].set_position_pid_i(iValue);
            g_md40[0].set_position_pid_d(dValue);
            g_md40[1].set_position_pid_p(pValue);
            g_md40[1].set_position_pid_i(iValue);
            g_md40[1].set_position_pid_d(dValue);
            g_md40[2].set_position_pid_p(pValue);
            g_md40[2].set_position_pid_i(iValue);
            g_md40[2].set_position_pid_d(dValue);
            g_md40[3].set_position_pid_p(pValue);
            g_md40[3].set_position_pid_i(iValue);
            g_md40[3].set_position_pid_d(dValue);
        } else if (v === E_ALL_VARS.e0) {
            g_md40[0].set_position_pid_p(pValue);
            g_md40[0].set_position_pid_i(iValue);
            g_md40[0].set_position_pid_d(dValue);
        } else if (v === E_ALL_VARS.e1) {
            g_md40[1].set_position_pid_p(pValue);
            g_md40[1].set_position_pid_i(iValue);
            g_md40[1].set_position_pid_d(dValue);
        } else if (v === E_ALL_VARS.e2) {
            g_md40[2].set_position_pid_p(pValue);
            g_md40[2].set_position_pid_i(iValue);
            g_md40[2].set_position_pid_d(dValue);
        } else if (v === E_ALL_VARS.e3) {
            g_md40[3].set_position_pid_p(pValue);
            g_md40[3].set_position_pid_i(iValue);
            g_md40[3].set_position_pid_d(dValue);
        } 
    }

    //% blockId="md40_set_speed_pid"
    //% block="将|$v|编码电机速度PID设为|P:|$p|I:|$i|D:|$d"
    //% v.options="E_ALL_VARS" v.defl="E_ALL_VARS.all"
    //% p.min=0 p.max=10 p.defl=1.5
    //% i.min=0 i.max=5 i.defl=1.5
    //% d.min=0 d.max=2 d.defl=1
    //% weight=88
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_set_speed_pid(v: E_ALL_VARS, p: number, i: number, d: number) {
        if (!g_md40 || g_md40.length === 0) return;

        let pValue = Math.round(p * 100);
        let iValue = Math.round(i * 100);
        let dValue = Math.round(d * 100);
        
        if (v === E_ALL_VARS.all) {
            g_md40[0].set_speed_pid_p(pValue);
            g_md40[0].set_speed_pid_i(iValue);
            g_md40[0].set_speed_pid_d(dValue);
            g_md40[1].set_speed_pid_p(pValue);
            g_md40[1].set_speed_pid_i(iValue);
            g_md40[1].set_speed_pid_d(dValue);
            g_md40[2].set_speed_pid_p(pValue);
            g_md40[2].set_speed_pid_i(iValue);
            g_md40[2].set_speed_pid_d(dValue);
            g_md40[3].set_speed_pid_p(pValue);
            g_md40[3].set_speed_pid_i(iValue);
            g_md40[3].set_speed_pid_d(dValue);
        } else if (v === E_ALL_VARS.e0) {
            g_md40[0].set_speed_pid_p(pValue);
            g_md40[0].set_speed_pid_i(iValue);
            g_md40[0].set_speed_pid_d(dValue);
        } else if (v === E_ALL_VARS.e1) {
            g_md40[1].set_speed_pid_p(pValue);
            g_md40[1].set_speed_pid_i(iValue);
            g_md40[1].set_speed_pid_d(dValue);
        } else if (v === E_ALL_VARS.e2) {
            g_md40[2].set_speed_pid_p(pValue);
            g_md40[2].set_speed_pid_i(iValue);
            g_md40[2].set_speed_pid_d(dValue);
        } else if (v === E_ALL_VARS.e3) {
            g_md40[3].set_speed_pid_p(pValue);
            g_md40[3].set_speed_pid_i(iValue);
            g_md40[3].set_speed_pid_d(dValue);
        }
    }

    //% blockId="md40_get_position_pid"
    //% block="$v|编码电机位置PID控制器|$pid_option"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% pid_option.options="PID_OPTIONS" pid_option.defl="PID_OPTIONS.P"
    //% blockType="reporter"
    //% weight=88
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_position_pid(v: E_VARS, pid_option: PID_OPTIONS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        if (pid_option === PID_OPTIONS.P) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_position_pid_p();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_position_pid_p();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_position_pid_p();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_position_pid_p();
            }
        } else if(pid_option === PID_OPTIONS.I) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_position_pid_i();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_position_pid_i();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_position_pid_i();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_position_pid_i();
            }
        } else if(pid_option === PID_OPTIONS.D) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_position_pid_d();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_position_pid_d();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_position_pid_d();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_position_pid_d();
            }
        }
        return 0;
    }

    //% blockId="md40_get_speed_pid"
    //% block="$v|编码电机速度PID控制器|$pid_option"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% pid_option.options="PID_OPTIONS" pid_option.defl="PID_OPTIONS.P"
    //% weight=87
    //% blockType="reporter"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_speed_pid(v: E_VARS, pid_option: PID_OPTIONS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        if(pid_option === PID_OPTIONS.P) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_speed_pid_p();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_speed_pid_p();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_speed_pid_p();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_speed_pid_p();
            }
        } else if(pid_option === PID_OPTIONS.I) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_speed_pid_i();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_speed_pid_i();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_speed_pid_i();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_speed_pid_i();
            }
        } else if(pid_option === PID_OPTIONS.D) {
            if (v === E_VARS.e0) {
                return g_md40[0].get_speed_pid_d();
            } else if (v === E_VARS.e1) {
                return g_md40[1].get_speed_pid_d();
            } else if (v === E_VARS.e2) {
                return g_md40[2].get_speed_pid_d();
            } else if (v === E_VARS.e3) {
                return g_md40[3].get_speed_pid_d();
            }
        }
        return 0;
    }

    //% blockId="md40_get_pwm_duty"
    //% block="$v|编码电机速度(\\%)"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% weight=86
    //% blockType="reporter"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_pwm_duty(v: E_VARS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        let duty = 0;
        if (v === E_VARS.e0) {
            duty = g_md40[0].get_pwm_duty();
        } else if (v === E_VARS.e1) {
            duty = g_md40[1].get_pwm_duty();
        } else if (v === E_VARS.e2) {
            duty = g_md40[2].get_pwm_duty();
        } else if (v === E_VARS.e3) {
            duty = g_md40[3].get_pwm_duty();
        }
        return Math.round(duty * 100 / 1023);
    }

    //% blockId="md40_get_speed"
    //% block="$v|编码电机速度(RPM)"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% weight=86
    //% blockType="reporter"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_speed(v: E_VARS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        let speed = 0;
        if (v === E_VARS.e0) {
            speed = g_md40[0].get_speed();
        } else if (v === E_VARS.e1) {
            speed = g_md40[1].get_speed();
        } else if (v === E_VARS.e2) {
            speed = g_md40[2].get_speed();
        } else if (v === E_VARS.e3) {
            speed = g_md40[3].get_speed();
        }
        return speed;
    }

    //% blockId="md40_get_position"
    //% block="$v|编码电机角度"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% weight=85
    //% blockType="reporter"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_position(v: E_VARS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        let position = 0;
        if (v === E_VARS.e0) {
            position = g_md40[0].get_position();
        } else if (v === E_VARS.e1) {
            position = g_md40[1].get_position();
        } else if (v === E_VARS.e2) {
            position = g_md40[2].get_position();
        } else if (v === E_VARS.e3) {
            position = g_md40[3].get_position();
        }
        return position;
    }

    //% blockId="md40_get_pulse_count"
    //% block="$v|编码电机脉冲数"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% weight=84
    //% blockType="reporter"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_pulse_count(v: E_VARS): number {
        if (!g_md40 || g_md40.length === 0) return 0;

        let pulse_count = 0;
        if (v === E_VARS.e0) {
            pulse_count = g_md40[0].get_pulse_count();
        } else if (v === E_VARS.e1) {
            pulse_count = g_md40[1].get_pulse_count();
        } else if (v === E_VARS.e2) {
            pulse_count = g_md40[2].get_pulse_count();
        } else if (v === E_VARS.e3) {
            pulse_count = g_md40[3].get_pulse_count();
        }
        return pulse_count;
    }

    //% blockId="md40_get_state"
    //% block="$v|编码电机状态|$state|?"
    //% v.options="E_VARS" v.defl="E_VARS.e0"
    //% state.options="D_STATE" state.defl="D_STATE.FREE"
    //% weight=83
    //% blockType="boolean"
    //% inlineInputMode=inline
    //% subcategory="MD40"
    export function md40_get_state(v: E_VARS, state: D_STATE): boolean {
        if (!g_md40 || g_md40.length === 0) return false;

        if (v === E_VARS.e0) {
            return g_md40[0].is_state(state);
        } else if (v === E_VARS.e1) {
            return g_md40[1].is_state(state);
        } else if (v === E_VARS.e2) {
            return g_md40[2].is_state(state);
        } else if (v === E_VARS.e3) {
            return g_md40[3].is_state(state);
        }
        return false;
    }

    //% blockId="md40_dc_run_pwm_duty"
    //% block="将|$v|电机|$dir|速度设为|$speed|\\% "
    //% v.options="D_VARS" v.defl="D_VARS.m0"
    //% speed.min=0 speed.max=100 speed.defl=100
    //% dir.options="CLOCKWISEE" dir.defl="CLOCKWISEE.True"
    //% weight=82
    //% inlineInputMode=inline
    //% color="#ffa502"
    //% subcategory="MD40"
    export function md40_dc_run_pwm_duty(v: D_VARS, speed: number, dir: CLOCKWISEE) {
        if (!g_md40 || g_md40.length === 0) return;

        speed = Math.round(speed * 1023 / 100);
        if (v === D_VARS.m0) {
            if (global_mode[0] !== "dc") {
                global_mode[0] = "dc";
                g_md40[0].setupDcMode();
            }
            g_md40[0].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === D_VARS.m1) {
            if (global_mode[1] !== "dc") {
                global_mode[1] = "dc";
                g_md40[1].setupDcMode();
            }
            g_md40[1].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === D_VARS.m2) {
            if (global_mode[2] !== "dc") {
                global_mode[2] = "dc";
                g_md40[2].setupDcMode();
            }
            g_md40[2].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        } else if (v === D_VARS.m3) {
            if (global_mode[3] !== "dc") {
                global_mode[3] = "dc";
                g_md40[3].setupDcMode();
            }
            g_md40[3].run_pwm_duty(speed, dir === CLOCKWISEE.True);
        }
    }

    //% blockId="md40_dc_stop"
    //% block="停止|$v|电机"
    //% v.options="D_ALL_VARS" v.defl="D_ALL_VARS.all"
    //% weight=81
    //% inlineInputMode=inline
    //% color="#ffa502"
    //% subcategory="MD40"
    export function md40_dc_stop(v: D_ALL_VARS) {
        if (!g_md40 || g_md40.length === 0) return;

        if (v === D_ALL_VARS.all) {
            g_md40[0].stop();
            g_md40[1].stop();
            g_md40[2].stop();
            g_md40[3].stop();
        } else if (v === D_ALL_VARS.m0) {
            g_md40[0].stop();
        } else if (v === D_ALL_VARS.m1) {
            g_md40[1].stop();
        } else if (v === D_ALL_VARS.m2) {
            g_md40[2].stop();
        } else if (v === D_ALL_VARS.m3) {
            g_md40[3].stop();
        }
    }
    

}