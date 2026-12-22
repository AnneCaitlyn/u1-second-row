# U1 Second Row

![U1 Second Row](media/U1_SR_Proto2.png)

This project aims to add extra active toolheads to the Snapmaker U1 3D printer to enable mixing of more materials in one print than previously possible, in a way that's relatively straightforward and cheap to make, while being compact enough so it can fit under the various top cover solutions.

This repo will be updated to contain all the information required to build this mod.

The experiments in creating a proof of concept are encouraging so far, the first tests with 7 toolheads were successful.

## Videos:

[Snapmaker U1 Second Row 7 Toolhead Cycle Test
](https://youtu.be/fCPoObHY3Uk
)

[Snapmaker U1 Second Row Quick Test Print](https://youtu.be/aU6lfWo0Jps
)

## Discord
[Snapmaker Discord Server U1 Second Row post link](https://discord.com/channels/1086575708903571536/1578184047497322709)

## Prototype

The mod seen in the videos is the first version which works, it is far from final.

## Firmware fork
This will be the home of the custom firmware:
[SnapmakerU1-Extended-Firmware-for-Second-Row](https://github.com/AnneCaitlyn/SnapmakerU1-Extended-Firmware-for-Second-Row)

### Some basic facts:
- Firmware controlling this is based on PAXX12 Extended Firmware for the Snapmaker U1, updated to handle more toolheads
- Extra toolheads are connected to an additional Snapmaker Hub Adapter Board with the standard Snapmaker U1 toolhead cables
- Extra MCUs needed for the lifter and feeders are made from Raspberry Pi Pico 2 boards
- The Hub Adapter Board and Rapsberry Pi Pico 2s are connected via a 4 port USB hub plugged in to the back of the printer
- Everything is powered by an extra PSU with the same parameters as the U1 has
- Orca printer profile modified for 7 toolheads, it can print, but the Snapmaker UI needs update
- Most mechanical parts are 3D printed from PLA and PETG, the plan is to move to PLA-HT or PLA-HP, which is rigid enough and can resist higher temps
- Switching between original and extra toolheads takes about 7 seconds with current configuration, original to original takes about 3 seconds with these speeds
- Nozzle offset calibration works with 7 toolheads
- Priming and cleaning at print start is not available in the first prototype, planned for next version
- Only max build height is affected, max height reduced to 260 mm, should be solved in the next version
- Extra toolheads are only lowered above the objects being printed when they are picked or parked
- The printed parts either replace or connect to parts of the [IKEA SAMLA Top Cover adapter made by Cyberdyne](https://www.printables.com/model/1551818-snapmaker-u1-top-cover-with-vent-opening-for-ikea)

### BOM
[U1_SR_Prototype_BOM.md](U1_SR_Prototype_BOM.md)

