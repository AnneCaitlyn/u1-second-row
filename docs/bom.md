# Bill of Materials

This BOM describes the **working prototype**, not a finalized manufacturing kit. Quantities, suppliers and part numbers will be refined for the first reproducible release. Verify dimensions, electrical ratings and compatibility before purchasing.

For the original draft list, see [U1_SR_Prototype_BOM.md](../U1_SR_Prototype_BOM.md).

## Snapmaker parts

| Qty | Part | Prototype use | Status |
|---:|---|---|---|
| 3 | Snapmaker U1 toolhead, right | Extra tools T4-T6 | Used |
| 1 | Snapmaker Hub Adapter Board | USB and power distribution for the extra toolheads | Used |
| 3 | Toolhead USB-C cable | Connect extra toolheads to the hub board | Used |
| 2 | Automatic Filament Feeder Module | Optional T4-T7 automatic feeding; software support is generated, physical bring-up pending | Prototype parts |
| 1 | Nozzle Cleaning Brushes & Parking Pads Kit | Prototype cleaning station and parking areas | Prototype parts |
| 1 set | Toolhead Thick Filament Tube, set of 4 | Filament route to extra heads | Prototype parts |
| 2 | U1 Feeder Extension Cable | Extra feeder connectivity | Optional/installed by revision |

## Electronics

| Qty | Part | Notes |
|---:|---|---|
| 1 | 24 V, 6.5 A supply | For example Mean Well LRS-150-24; use qualified mains wiring and suitable enclosure |
| 2 | Raspberry Pi Pico 2 | Pico A for lift and feeder A; Pico B for feeder B, HUB power control and targeted updater BOOT outputs |
| 1 | Four-port USB hub | For example ORICO-MH4PU-P; connected to the printer's rear USB |
| 2  | Micro USB Cable                  | To connect the RPI Pico 2 boards to the USB hub                                                               |
| 1 | 3 A LM2596 step-down module | Prototype low-voltage rail; final rail and rating must be verified |
| 1 | BTT TMC2209 V3.0 stepper driver | Drives the rack lift motor |
| 2 | DRV8833 dual H-bridge driver | Feeder motor support |
| 1 | NEMA 17, 42-34 stepper motor | Lift drive |
| 3 | MS/SG90-180 servo motor | Row bottom and upper lock and wiper deploy servo |
| 1 | JST PH 2.0, 4-pin cable | Hub Adapter Board power connection; verify mating part against the installed board |
| 6 | Microswitch | Three tool-presence inputs, two rack-position endstops and one wiper station park switch |
| 1 | Relay or switching module | Second-bank power control; selected part and load rating to be documented |
| 1 | 100 µF electrolytic capacitor, voltage rated above the motor rail | TMC driver local supply decoupling |
| 1 set | Fuses and holders | DC branch protection; final ratings depend on the wiring design |

> Values for fuse ratings, wire gauge, terminal blocks, PSU enclosure, grounding and relay isolation will be specified only after the final electrical design is reviewed. Do not copy the prototype wiring without verification.

## Mechanical hardware

| Qty | Part | Prototype use |
|---:|---|---|
| 8 | 5 mm x 5 mm cylindrical neodymium magnet | Dock/latch |
| 4 lengths | 4 mm OD, 2 mm ID PTFE tube, about 300 mm each | Filament guides |
| Approx. 30 | 3.5 mm x 20 mm Polyfix 45° thread-profile T10 screws | Printed-part assembly |
| 1 | Bicycle shifter cable | Lift actuation cable |
| 7 | 4 mm x 57 mm aluminium pin | Axles/pivots |
| 1 | 4 mm x 185 mm aluminium rod | Rack axle/support |

## Printed parts

The current prototype consists of the following functional part groups. Quantities, orientation, material and layer settings are not yet frozen:

- second-row lifter/holder;
- lifter arms and braces;
- front and lower connectors;
- axles and bearing interfaces;
- stepper holder;
- cable drum and cord fixture;
- rear Hub Adapter Board holder;
- dock-switch holders;
- PTFE guide; and
- cleaning-station parts, where fitted.

The validated release will include:

- source CAD;
- STEP and STL exports;
- print orientation and support notes;
- recommended material and settings;
- estimated filament and print time; and
- a revision tied to the assembly manual.

## Interfaces and top-cover dependency

The current printed parts replace or connect to parts of the [IKEA SAMLA Top Cover adapter by Cyberdyne](https://www.printables.com/model/1551818-snapmaker-u1-top-cover-with-vent-opening-for-ikea).

[Back to README](../README.md)
