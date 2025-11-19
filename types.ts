
export enum LightingType {
  NATURAL = 'Natural Light',
  STUDIO = 'Studio Light',
  GOLDEN_HOUR = 'Golden Hour',
  BLUE_HOUR = 'Blue Hour',
  CINEMATIC = 'Cinematic',
  DRAMATIC = 'Dramatic',
}

export enum CameraAngle {
  FRONT = 'Front View',
  SIDE = 'Side View',
  TOP = 'Top View',
  ANGLE_45 = '45° Angle',
  CLOSE_UP = 'Close-up',
  MACRO = 'Macro Shot',
}

export interface ImageData {
  base64: string;
  mimeType: string;
}
