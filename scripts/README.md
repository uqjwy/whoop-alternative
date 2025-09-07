# Scripts - Whoop Alternative

Build and test scripts for the Whoop Alternative project.

## Available Scripts

### `test_wrist_artifacts.sh`
Validation script to ensure all wrist placement artifacts have been removed and code is optimized for upper arm placement.

**Usage:**
```bash
cd scripts/
./test_wrist_artifacts.sh
```

**What it tests:**
- Firmware code for wrist-specific references
- Mobile app code for placement assumptions
- Documentation consistency
- Test file completeness
- Build system integrity

**Expected Output:**
- ✅ All tests pass: Project is clean and ready for upper arm placement
- ❌ Issues found: Review reported files and fix placement-specific code

### Future Scripts
- `build_firmware.sh` - Automated firmware build for all targets
- `run_tests.sh` - Complete test suite execution
- `deploy_app.sh` - Mobile app build and deployment
- `validate_hardware.sh` - Hardware compatibility checks

## Development Guidelines

All scripts should:
- Have clear usage documentation
- Return proper exit codes (0 = success, 1+ = error)
- Provide meaningful error messages
- Be executable on macOS and Linux
- Follow shell script best practices
