# emakefun-md40 MakeCode Extension

This is a MakeCode extension for the emakefun-md40 motor driver module, which allows you to control motors using the MakeCode platform.

## Features

- Support for encoder motors and DC motors
- Set motor speed, position, and PID parameters
- Read motor status, speed, position, and pulse count
- Support for multiple motors (up to 4 motors)
- Easy-to-use blocks interface

## Installation

1. Open MakeCode for micro:bit at https://makecode.microbit.org/
2. Click on "Extensions" in the toolbar
3. Search for "emakefun-md40" and click "Import"
4. The extension will be added to your project

## Usage

### Initialize the Module

```blocks
emakefun_md40.md40_init(0x16)
```

### Set Encoder Motor Parameters

```blocks
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)
```

### Control Encoder Motor Speed

```blocks
emakefun_md40.md40_run_speed(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True)
```

### Control Encoder Motor Position

```blocks
emakefun_md40.md40_move_to(emakefun_md40.E_VARS.e0, 50, 180)
```

### Stop Motor

```blocks
emakefun_md40.md40_encoder_stop(emakefun_md40.E_ALL_VARS.all)
```

### Read Motor Status

```blocks
let speed = emakefun_md40.md40_get_speed(emakefun_md40.E_VARS.e0)
let position = emakefun_md40.md40_get_position(emakefun_md40.E_VARS.e0)
let state = emakefun_md40.md40_get_state(emakefun_md40.E_VARS.e0)
```

### Set PID Parameters

```blocks
emakefun_md40.md40_set_position_pid(emakefun_md40.E_ALL_VARS.all, 2.0, 0.1, 0.05)
emakefun_md40.md40_set_speed_pid(emakefun_md40.E_ALL_VARS.all, 1.0, 0.5, 0.1)
```

### Control DC Motors

```blocks
emakefun_md40.md40_dc_run_pwm_duty(emakefun_md40.D_VARS.m0, 1023, emakefun_md40.CLOCKWISEE.True)
emakefun_md40.md40_dc_stop(emakefun_md40.D_ALL_VARS.all)
```

## Block Categories

### Encoder Motor Settings
- Initialize encoder motor
- Set position PID parameters
- Set speed PID parameters

### Encoder Motor Control
- Run with PWM duty
- Run with speed (RPM)
- Move relative angle
- Move to absolute position
- Reset motor
- Stop motor

### Encoder Motor Get
- Get PWM duty
- Get speed (RPM)
- Get position (degrees)
- Get pulse count
- Get motor state

### DC Motor Control
- Run with PWM duty
- Stop motor

## Technical Details

### I2C Address
The default I2C address is 0x16. You can change this address when initializing the module.

### Motor Indexes
- Encoder motors: e0, e1, e2, e3
- DC motors: m0, m1, m2, m3

### Command Protocol
The module uses a simple I2C command protocol with register addresses for different functions:
- Command Type Register: 0x11
- Command Index Register: 0x12
- Command Parameter Register: 0x13
- Command Execute Register: 0x23

## Example Projects

### Simple Motor Control
```blocks
// Initialize the module
emakefun_md40.md40_init(0x16)

// Set encoder motor parameters
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)

// Run motor e0 at 50 RPM clockwise
emakefun_md40.md40_run_speed(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True)

// Wait for 2 seconds
basic.pause(2000)

// Stop all motors
emakefun_md40.md40_encoder_stop(emakefun_md40.E_ALL_VARS.all)
```

### Position Control Example
```blocks
// Initialize the module
emakefun_md40.md40_init(0x16)

// Set encoder motor parameters
emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD)

// Set position PID parameters
emakefun_md40.md40_set_position_pid(emakefun_md40.E_ALL_VARS.all, 2.0, 0.1, 0.05)

// Move motor e0 to 180 degrees at 50 RPM
emakefun_md40.md40_move_to(emakefun_md40.E_VARS.e0, 50, 180)

// Wait for the motor to reach the position
basic.pause(3000)

// Read and display the position
let position = emakefun_md40.md40_get_position(emakefun_md40.E_VARS.e0)
basic.showNumber(position)
```

## License

MIT License

## Supported Targets

- for PXT/microbit

## Credits

Developed by emakefun team
