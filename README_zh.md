# emakefun-md40 MakeCode扩展

这是一个用于emakefun-md40电机驱动模块的MakeCode扩展，允许您使用MakeCode平台控制电机。

## 功能特性

- 支持编码电机和直流电机
- 设置电机速度、位置和PID参数
- 读取电机状态、速度、位置和脉冲计数
- 支持多个电机（最多4个电机）
- 易于使用的积木块界面

## 安装方法

1. 打开MakeCode for micro:bit，网址：https://makecode.microbit.org/
2. 点击工具栏中的"扩展"
3. 搜索"emakefun-md40"并点击"导入"
4. 扩展将被添加到您的项目中

## 案例

1. [md40编码电机-电机转动](https://makecode.microbit.org/_KmwTMhgF7hWz)
2. [md40编码电机-控制转动角度](https://makecode.microbit.org/_FUxYvM8V7Kgs)
3. [md40直流电机](https://makecode.microbit.org/_9hiUjCVXqaL2)

## 使用说明

### 初始化模块

```blocks
emakefun_md40.md40_init(0x16)
```

### 设置编码电机参数

```blocks
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)
```

### 控制编码电机速度

```blocks
emakefun_md40.md40_run_speed(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True)
```

### 控制编码电机位置

```blocks
emakefun_md40.md40_move_to(emakefun_md40.E_VARS.e0, 50, 180)
```

### 停止电机

```blocks
emakefun_md40.md40_encoder_stop(emakefun_md40.E_ALL_VARS.all)
```

### 读取电机状态

```blocks
let speed = emakefun_md40.md40_get_speed(emakefun_md40.E_VARS.e0)
let position = emakefun_md40.md40_get_position(emakefun_md40.E_VARS.e0)
let state = emakefun_md40.md40_get_state(emakefun_md40.E_VARS.e0)
```

### 设置PID参数

```blocks
emakefun_md40.md40_set_position_pid(emakefun_md40.E_ALL_VARS.all, 2.0, 0.1, 0.05)
emakefun_md40.md40_set_speed_pid(emakefun_md40.E_ALL_VARS.all, 1.0, 0.5, 0.1)
```

### 控制直流电机

```blocks
emakefun_md40.md40_dc_run_pwm_duty(emakefun_md40.D_VARS.m0, 1023, emakefun_md40.CLOCKWISEE.True)
emakefun_md40.md40_dc_stop(emakefun_md40.D_ALL_VARS.all)
```

## 积木分类

### 编码电机设置

- 初始化编码电机
- 设置角度PID参数
- 设置速度PID参数

### 编码电机控制

- PWM占空比运行
- 速度模式运行
- 相对角度移动
- 绝对位置移动
- 重置电机
- 停止电机

### 编码电机获取

- 获取PWM占空比
- 获取RPM速度
- 获取角度位置
- 获取脉冲计数
- 获取电机状态

### 直流电机控制

- PWM占空比运行
- 停止电机

## 技术细节

### I2C地址

默认I2C地址为0x16。您可以在初始化模块时更改此地址。

### 电机索引

- 编码电机：e0, e1, e2, e3
- 直流电机：m0, m1, m2, m3

### 命令协议

模块使用简单的I2C命令协议，不同功能有不同的寄存器地址：

- 命令类型寄存器：0x11
- 命令索引寄存器：0x12
- 命令参数寄存器：0x13
- 命令执行寄存器：0x23

## 示例项目

### 简单电机控制

```blocks
// 初始化模块
emakefun_md40.md40_init(0x16)

// 设置编码电机参数
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)

// 以50 RPM顺时针运行电机e0
emakefun_md40.md40_run_speed(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True)

// 等待2秒
basic.pause(2000)

// 停止所有电机
emakefun_md40.md40_encoder_stop(emakefun_md40.E_ALL_VARS.all)
```

### 位置控制示例

```blocks
// 初始化模块
emakefun_md40.md40_init(0x16)

// 设置编码电机参数
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)

// 设置位置PID参数
emakefun_md40.md40_set_position_pid(emakefun_md40.E_ALL_VARS.all, 2.0, 0.1, 0.05)

// 以50 RPM将电机e0移动到180度
emakefun_md40.md40_move_to(emakefun_md40.E_VARS.e0, 50, 180)

// 等待电机到达位置
basic.pause(3000)

// 读取并显示位置
let position = emakefun_md40.md40_get_position(emakefun_md40.E_VARS.e0)
basic.showNumber(position)
```

## 许可证

MIT许可证

## 支持的目标

- PXT/microbit

## 开发者

由emakefun团队开发
