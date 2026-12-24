# U1 Second Row - extra toolhead experiment in progress

<img src="media/U1_SR_Proto2_1.jpg" alt="U1 Second Row" width="100%">

The U1 Second Row adds three extra active toolheads to the Snapmaker U1, bringing the current prototype to **seven physical tools (T0-T6)**. The extra row swings down to the tool-change position only when needed, then returns to its parked position for normal printing.  
  
The aim is to achieve a compact and relatively cheap solution, which can fit under various top covers.

The prototype combines a motor-driven tool rack, a second Snapmaker Hub Adapter Board, additional Pico 2 controllers, Klipper firmware changes and a modified seven-tool Orca profile. The first complete tool cycle and multi-material test prints have worked on a physical U1.

> **Prototype status:** This is not a finished or safety-certified modification. The electronics, CAD, build instructions and firmware must be 
reviewed for the specific printer and revision before use. Videos were recorded with Prototype 1, latest materials show Prototype 2 design.
<p align="center">
  <a href="https://youtu.be/fCPoObHY3Uk">
    <img src="media/seven-toolhead-cycle.png" alt="Seven-toolhead cycle test, row raised" width="49%">
  </a>
  <a href="https://youtu.be/aU6lfWo0Jps">
    <img src="media/seven-tool-test-print.png" alt="Seven-tool test print at 14:03 with the finished print visible" width="49%">
  </a>
</p>

<p align="center">
  <img src="media/U1_SR_Front_Aligned.png" alt="U1 Second Row front view" width="49%">
  <img src="media/U1_SR_Back_Aligned.png" alt="U1 Second Row back view" width="49%">
</p>

## Ready

- Seven configured physical toolheads (T0-T6).
- Automatic picking and parking across the stock and second rows.
- Lift control with row-position and lock interlocks.
- Toolhead dock sensing and multi-tool XYZ-offset calibration.
- Second Hub Adapter Board for the three extra toolheads.
- Seven-tool Orca profile and working multi-tool test prints.
- Servo-driven rear-right wiper and waste-chute station with parked-position detection.
- Priming, purging, wiping and flow-calibration cleanup for T4-T6.
- Optional automatic feeder handling for two stock feeder modules, including configured T4-T7 load/unload mapping and entangle sensors (software-complete; hardware validation pending).
- Guarded preflight and update workflow for configured T4-T7 toolhead firmware, including pending updates after firmware upgrades (software-complete; electrical interface validation pending).
- Firmware configuration options for various build levels.
- Interactive tool-change timing, wiper, lift, lock and fault simulation.
- Interactive exploded view of the CAD assembly.

## In Progress

- Expand to the full set of eight physical toolheads (T7).
- Fit, calibrate and physically validate the feeder adapters, 6 V supplies and DRV8833 drivers.
- Validate the isolated HUB power/BOOT wiring and complete a real T4-T7 DFU update cycle.
- Add RFID mapping and improve filament routing.
- Recover some of the prototype's reduced maximum build height.
- Improve top-cover compatibility and cable management by designing a riser. 
- Publish final CAD exports, print settings, assembly photos and calibrated build values.
- Improve Fluidd/HelixScreen support for extra-tool setup and fault recovery.
- Design a PCB to combine all the electronic components into a single, easy to handle unit

## Interactive visualisation

<a href="https://annecaitlyn.github.io/u1-second-row/printer-visualisation/">
  <img src="media/printer_visualisation_preview.gif" alt="Animated preview of the interactive U1 Second Row visualisation" width="100%">
</a>

The [interactive 3D visualisation](https://annecaitlyn.github.io/u1-second-row/printer-visualisation/) shows machine motion, tool changes, the lift, row locks, wiper, fault simulations, timing data and an exploded assembly view.

## Timeline

<a href="docs/project-timeline.md">
  <img src="media/fusion_design_history.gif" alt="Fusion mechanical design history" width="100%">
</a>

The project progressed from initial research in October 2026 to the first seven-tool print in December 2026. See the [complete project timeline](docs/project-timeline.md) for the dated milestones and development phases.

## Firmware

The Second Row firmware is developed in [AnneCaitlyn/SnapmakerU1-Extended-Firmware-for-Second-Row](https://github.com/AnneCaitlyn/SnapmakerU1-Extended-Firmware-for-Second-Row).

<a href="https://github.com/AnneCaitlyn/SnapmakerU1-Extended-Firmware-for-Second-Row/pull/1">
  <img src="media/GitHub_Build.png" alt="Second Row firmware pull request build artifacts and checks" width="100%">
</a>

The pull request is currently a draft and contains the firmware integration work for the Second Row prototype. The current 2.2.0 image flow also verifies feeder config generation, independent HUB power/BOOT controls, updater preflight and pending extra-head update handling.

## Snapmaker Orca Profile

<a href="profiles/Snapmaker%20U1%20%280.4%20nozzle%29%20-%207T.json">
  <img src="media/SnOrca_Profile.png" alt="Snapmaker Orca seven-tool U1 profile" width="100%">
</a>

The [Snapmaker U1 seven-tool profile](profiles/Snapmaker%20U1%20%280.4%20nozzle%29%20-%207T.json) extends the stock 0.4 mm U1 user preset to T0-T6. Install it with its matching [profile info file](profiles/Snapmaker%20U1%20%280.4%20nozzle%29%20-%207T.info) in Snapmaker Orca's `user/default/machine` folder, then restart Orca. The stock Snapmaker device page currently exposes only four tools, please make sure the material assignments for the first 4 are correct. In standard Orca, there is direct material toolhead mapping, so this is not a problem there.

## Wiring Guide

<a href="https://annecaitlyn.github.io/u1-second-row/wiring-guide.html">
  <img src="media/wiring-guide-preview.gif" alt="Interactive Second Row Wiring Guide preview" width="100%">
</a>

The self-contained [interactive Wiring Guide](https://annecaitlyn.github.io/u1-second-row/wiring-guide.html) covers build options, component status, connections, pin searches, parts and electrical nets. It works offline. Wiring marked as planned or on the roadmap is not a finished electrical specification.

## BOM

The current prototype BOM includes:

| Area | Main items |
|---|---|
| Snapmaker parts | 3 extra U1 toolheads, Hub Adapter Board and USB-C cables; optional feeder modules, extension cables and cleaning kit |
| Electronics | 24 V PSU, 2 Pico 2 controllers, TMC2209/NEMA 17 lift, SG90 wiper servo, USB hub, 6 microswitches, relay, capacitor and fuses |
| Optional feeder/update hardware | 2 DRV8833 drivers, Pico B, 6 V supply hardware and isolated HUB power/per-head BOOT wiring |
| Mechanical hardware | 8 magnets, PTFE guides, 7 aluminium pins, 1 aluminium rod, bicycle shifter cable and printed-part screws |
| Printed parts | Lift and row holders, arms/braces, connectors, axles, motor/drum hardware, switch/hub holders, PTFE guide and wiper station |

[Open the complete prototype BOM](docs/bom.md)

## References

The links below are the external sources used during the research. Direct image URLs embedded in Snapmaker wiki pages are represented by the source pages rather than repeated individually.

### Core source code and firmware

- [Snapmaker/u1-klipper](https://github.com/Snapmaker/u1-klipper) — U1 Klipper fork
- [Snapmaker/u1-moonraker](https://github.com/Snapmaker/u1-moonraker) — U1 Moonraker fork
- [Snapmaker/u1-fluidd](https://github.com/Snapmaker/u1-fluidd) — U1 Fluidd source
- [Snapmaker/OrcaSlicer](https://github.com/Snapmaker/OrcaSlicer) — Snapmaker OrcaSlicer fork
- [Snapmaker/snapmaker-profiles](https://github.com/Snapmaker/snapmaker-profiles) — Snapmaker slicer profiles
- [Snapmaker/snapmaker_control](https://github.com/Snapmaker/snapmaker_control) — Snapmaker Control source
- [Klipper3d/klipper](https://github.com/Klipper3d/klipper) — upstream Klipper
- [paxx12-snapmaker-u1/SnapmakerU1-Extended-Firmware](https://github.com/paxx12-snapmaker-u1/SnapmakerU1-Extended-Firmware) — community Extended Firmware
- [Extended Firmware 2.2.0 rebase PR #973](https://github.com/paxx12-snapmaker-u1/SnapmakerU1-Extended-Firmware/pull/973)

### Community measurements and related projects

- [heavydms/u1-feeder-controller](https://github.com/heavydms/u1-feeder-controller) — U1 feeder-controller research
- [Pinned feeder electrical measurements, commit 856fd01](https://github.com/heavydms/u1-feeder-controller/blob/856fd01bdbfb5f12d3860fadbe08e5556f54c581/docs/u1-feeder-electrical.md)
- [Pinned feeder controller design, commit 856fd01](https://github.com/heavydms/u1-feeder-controller/blob/856fd01bdbfb5f12d3860fadbe08e5556f54c581/docs/controller.md)
- [JNP-1/Snapmaker-U1-Config](https://github.com/JNP-1/Snapmaker-U1-Config) — speed and dock configuration reference
- [wasikuss/snapmaker-u1-remote-rfid-reader](https://github.com/wasikuss/snapmaker-u1-remote-rfid-reader) — remote RFID reader
- [baze/snapmaker-u1-drybox-nfc-reader](https://gitlab.com/baze/snapmaker-u1-drybox-nfc-reader) — dry-box NFC reader
- [suchmememanyskill/OpenRFID](https://github.com/suchmememanyskill/OpenRFID) — OpenRFID
- [BIQU PopStation mini](https://neo.bttwiki.com/en/docs/more-series/pop-module/popstation-mini/) — alternate feeder/buffer reference
- [dcan999/Sidecar-Beta](https://github.com/dcan999/Sidecar-Beta) — parallel U1 filament-capacity project
- [MakerWorld U1 model 2396929](https://makerworld.com/pl/models/2396929)
- [MakerWorld U1 model 2464667](https://makerworld.com/pl/models/2464667)
- [Snapmaker U1 Reddit discussion](https://www.reddit.com/r/SnapmakerU1/comments/1tlk27r/)

### Snapmaker documentation and support

- [Snapmaker wiki](https://wiki.snapmaker.com/en/home)
- [Snapmaker U1 product page](https://wiki.snapmaker.com/en/snapmaker_u1)
- [Snapmaker U1 FAQ](https://wiki.snapmaker.com/en/FAQ/u1)
- [Snapmaker U1 specifications](https://www.snapmaker.com/snapmaker-u1/specs)
- [U1 troubleshooting request](https://snapmaker.formcrafts.com/u1-troubleshooting-request)
- [Right-slot toolhead product data](https://us.snapmaker.com/products/toolhead-2-3-4-right-slot-for-snapmaker-u1.json)

#### Toolhead and docking

- [Manual toolhead detachment](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/How_to_manually_detach_the_toolhead)
- [Toolhead replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_replacement_guide)
- [Toolhead disassembly and reassembly](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_disassembly_and_reassembly)
- [Toolhead PCB replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_pcb_replacement_guide)
- [Toolhead male-mount replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_male_mount_replacement_guide)
- [Toolhead cable replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_cable_replacement_guide)
- [Toolhead cable installation](https://wiki.snapmaker.com/en/snapmaker_u1/Important_Notice/u1_toolhead_cable_installation)
- [Toolhead docking bracket replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/toolhead_docking_bracket_replacement_guide)
- [Parking bracket replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/parking_bracket_replacement_guide)
- [Pick and park coordinate adjustment](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/u1_how_to_adjust_the_pick_and_park_coordinates)
- [Docking Hall-sensor board replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/docking_Hall_sensor_board_replacement_guide)
- [Bypassing a faulty toolhead](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/bypass_a_faulty_toolhead)

#### Electronics, feeders and cleaning

- [Hub board replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/hub_board_replacement_guide)
- [Hub board connection issue](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/hub-board-connection-issue)
- [Main control board replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/main_control_board_replacement_guide)
- [Power supply replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/power_supply_replacement_guide)
- [Filament feeder replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/filament_feeder_replacement_guide)
- [Filament tube replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/filament_tube_replacement_guide)
- [Nozzle wiper replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/nozzle_wiper_replacement_guide)
- [Cleaning brushes and parking pads replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/u1_cleaning_brushes_and_pads_replacement_guide)

#### Mechanical maintenance and enclosure

- [Core-components maintenance](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/Core_Components_Maintenance_Guide)
- [XY belt path](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/xy-belt-path)
- [Carbon-rod replacement](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/u1_carbon_rod_replacement_guide)
- [Pogo-pin contact anomaly](https://wiki.snapmaker.com/en/snapmaker_u1/troubleshooting/pogopin_contact_anomaly)
- [Top cover](https://wiki.snapmaker.com/en/snapmaker_u1/top_cover)
- [Top-cover seating](https://wiki.snapmaker.com/en/resource_hub/top_cover_seating)
- [Top-cover upper/lower housing replacement](https://wiki.snapmaker.com/en/snapmaker_u1/replacement_guide/top-cover_housing_upper-and-lower)

### Forum and program references

- [Top-cover Add-on port discussion](https://forum.snapmaker.com/t/43238)
- [Feeder connector discussion #40686](https://forum.snapmaker.com/t/40686/4)
- [Feeder connector discussion #40272](https://forum.snapmaker.com/t/40272/13)
- [Feeder connector/header discussion #41652](https://forum.snapmaker.com/t/41652/3)
- [Innovation Fund](https://www.snapmaker.com/innovation-fund)
- [Innovation Fund Phase 2 submission rules](https://forum.snapmaker.com/t/read-first-about-the-innovation-fund-phase-2-project-submission-category/43732)
