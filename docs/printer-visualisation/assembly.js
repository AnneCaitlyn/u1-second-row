// Presentation groups for the interactive exploded view. Group vectors live here;
// screw-specific axial vectors are derived from the visible Fusion bodies on export.
window.U1SR_MANUAL = {
  warning: "Conceptual exploded view only. Confirm fastener torque, wiring and safety procedures before assembly.",
  groups: {
    lift: {
      title: "Swinging rack",
      vector: [0, 145, 35],
    },
    upperLockTower: {
      title: "Upper lock tower",
      vector: [-30, 0, 0],
    },
    bottomBrace: {
      title: "Lower brace",
      vector: [0, -170, 0],
    },
    lifterTower: {
      title: "Lift drive tower",
      vector: [180, 0, 0],
    },
    drum: {
      title: "Winch drum",
      vector: [-190, 80, 125],
    },
    bottomLock: {
      title: "Lower lock",
      vector: [0, -125, -20],
    },
    upperLock: {
      title: "Upper lock",
      vector: [0, 40, -145],
    },
    wiperServo: {
      title: "Wiper servo",
      vector: [180, 70, -35],
    },
    wiperServoArm: {
      title: "Wiper servo arm",
      vector: [145, 50, 25],
    },
    wiperHelperArm: {
      title: "Wiper helper arm",
      vector: [145, 50, -25],
    },
    wiperStation: {
      title: "Wiper and waste chute",
      vector: [180, 25, 0],
    },
  },
};
