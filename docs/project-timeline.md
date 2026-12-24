# Project Timeline

This timeline records the public milestones of the first working Second Row prototype. It combines dated repository history, Fusion 360 versions, physical printer tests, generated documentation and released media.

As of 2026-12-24, the Fusion design has 93 saved versions. The project also contains the printer test history, an interactive 3D machine model, a generated wiring guide, firmware build tooling and a documented 2.2.0 deployment path.

| Date | Milestone |
|---|---|
| 2026-10-14 | Research started into the U1's toolhead, Klipper, Moonraker, Fluidd and slicer limits |
| 2026-10-16 | Initial `U1_Second_Row` mechanical design started |
| 2026-10-25 | First physical prototype part printed |
| 2026-11-07 | Release-candidate swing layout reached a printed, assembled form |
| 2026-11-15 | A second Hub Adapter Board was tested over USB on the U1 |
| 2026-11-16 | Pico 2 lift-controller firmware was built and loaded through Klipper |
| 2026-11-28 | Winch-based lift development moved from drive studies to physical tests |
| 2026-11-30 | Lift controller installed on the printer for the first lift tests |
| 2026-12-03 | All three extra toolheads powered and enumerated through the second hub; seven physical tools were configured |
| 2026-12-05 | First complete tool-cycle runs without retries |
| 2026-12-06 | First seven-toolhead print |
| 2026-12-07 | Multi-tool XYZ-offset calibration completed |
| 2026-12-09 | Public quick test-print video posted |
| 2026-12-10 | Public seven-toolhead cycle video posted |
| 2026-12-11 | Project evidence consolidated into a dated timeline and Innovation Fund checklist; the Fusion design-history animation was rendered and exported for browsers. The public repository received its first cover image and documentation/media links |
| 2026-12-12 | Mechanical design accelerated through Fusion v53-v58, with six saved revisions in one day |
| 2026-12-13 | Cleaning-station layout moved to the rear-right crank-driven position. The public repository gained the expanded BOM, project image, video/Discord links, hardware details and current feature/limit notes; Fusion v59 was saved |
| 2026-12-14 | The 2.2.0 paxx12 Extended Firmware base was available from the merged upstream 2.2.0 rebase. The public README was expanded with the prototype's printed, electrical and top-cover details; Fusion v60 was saved |
| 2026-12-15 | Interactive 3D printer model added. It initially combined visible Fusion CAD geometry with simplified printer, carriage, toolhead and motor scans, and replayed the Klipper tool-change sequence |
| 2026-12-16 | Snapmaker's u1-klipper 2.2.0 source was released. Fusion v61-v64 refined the Proto2 geometry while the firmware target moved to the matching 2.2.0 source |
| 2026-12-17 | Major integration and documentation pass: the N-tool Klipper patch was ported to paxx12's stock-2.2.0 develop base; the 3D page was regenerated from Fusion v69; a rear-right SG90 cleaning/waste-chute drive and push-to-toggle lift latch were animated; Proto2 lifter STL, technical patch explanation and v69 mechanical design-history media were generated. Fusion v65-v70 were saved |
| 2026-12-18 | Research-history presentation asset generated: design-history recording |
| 2026-12-19 | Interactive wiring system created from a WireViz source. It documents the base, feeder, wiper and head-power-relay options, adds parallel-wire routing, end tags, part panels, pin/net highlighting and a browser layout editor. Fusion v71-v73 were saved |
| 2026-12-20 | Proto2 design refinement continued in Fusion v74, while the wiring and 2.2.0 integration work was prepared for packaging |
| 2026-12-21 | Deployment package completed around the 2.2.0 develop image: row-lock servos were driven from tool changes; configs were generated per wiring level and for 1-4 extra heads; machine-specific chip/position settings were extracted; Firmware Config selected the wiring level; a flashable Extended Firmware image with the Second Row overlay was built and preflighted; matching RP2350 Pico A/B firmware was built. Fusion v75 was saved |
| 2026-12-22 | Rear-right servo wiper station integrated with T4-T6 priming, purge, wiping and flow-calibration workflows |
| 2026-12-23 | Interactive printer visualisation expanded with Orca bed geometry, CAD appearances, wiper linkage, tool-change timing history and an exploded/part-inspection mode |
| 2026-12-24 | Optional T4-T7 feeder configuration and guarded per-head second-HUB firmware updater added; the rebuilt firmware image passes its offline feeder/updater verification flow |


## Mechanical design history

This 43-second animation plays the latest 93-version parametric design history from the initial printer scan through the current Second Row mechanism. It shows how the lifter, arms, braces, motor mount, winch, sensors, hub mount and cleaning-station parts developed through the prototype revisions.

![Mechanical design history](../media/fusion_design_history.gif)

[Watch the full-resolution MP4](../media/fusion_design_history.mp4) · [Watch the WebM version](../media/fusion_design_history.webm)

## Prototype test montage

A 49-second montage of the physical prototype recordings, ordered by the dates in their filenames. It follows the project from the early lifter experiments to the December tool-change and print tests, with a date overlay on every clip and a camera-only view of the completed print at the end.

[![Prototype test montage](../media/prototype-test-montage.gif)](../media/prototype-test-montage.mp4)

[Back to README](../README.md)
