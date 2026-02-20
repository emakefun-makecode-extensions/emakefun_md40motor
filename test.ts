// Test cases for emakefun-md40 MakeCode extension

// Initialize the module
test.test("Initialize module", () => {
    emakefun_md40.md40_init(0x16);
    // No assertion, just checking if it runs without errors
});

// Test encoder motor initialization
test.test("Set encoder motor parameters", () => {
    emakefun_md40.md40_motor_init_encoder(emakefun_md40.E_ALL_VARS.all, 12, 90, emakefun_md40.PHASE_RELATIONS.A_LEAD);
});

// Test motor control functions
test.test("Motor control functions", () => {
    // Test speed control
    emakefun_md40.md40_run_speed(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True);
    
    // Test position control
    emakefun_md40.md40_move_to(emakefun_md40.E_VARS.e0, 50, 180);
    
    // Test relative movement
    emakefun_md40.md40_move(emakefun_md40.E_VARS.e0, 50, emakefun_md40.CLOCKWISEE.True, 90);
    
    // Test stopping motor
    emakefun_md40.md40_encoder_stop(emakefun_md40.E_ALL_VARS.all);
});

// Test PID setting functions
test.test("PID parameter settings", () => {
    emakefun_md40.md40_set_position_pid(emakefun_md40.E_ALL_VARS.all, 2.0, 0.1, 0.05);
    emakefun_md40.md40_set_speed_pid(emakefun_md40.E_ALL_VARS.all, 1.0, 0.5, 0.1);
});

// Test DC motor functions
test.test("DC motor control", () => {
    emakefun_md40.md40_dc_run_pwm_duty(emakefun_md40.D_VARS.m0, 512, emakefun_md40.CLOCKWISEE.True);
    emakefun_md40.md40_dc_stop(emakefun_md40.D_ALL_VARS.all);
});

// Test reset function
test.test("Reset motor", () => {
    emakefun_md40.md40_reset(emakefun_md40.E_ALL_VARS.all);
});

// Run all tests
test.runAll();