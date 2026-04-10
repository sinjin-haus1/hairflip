import { Injectable } from '@nestjs/common';
import { HairTemplate } from './hair-template.entity';

@Injectable()
export class TemplatesService {
  private templates: HairTemplate[] = [
    { id: 'dramatic', name: 'Dramatic Reveal', description: 'Slow zoom, suspenseful music, big transformation energy', style: 'dramatic' },
    { id: 'fresh', name: 'Fresh & Frizz-Free', description: 'Bright, pop music, smooth and silky vibes', style: 'fresh' },
    { id: 'balayage', name: 'Balayage Magic', description: 'Sun-kissed, dimensional color reveal', style: 'balayage' },
    { id: 'vibrant', name: 'Vibrant Color', description: 'Bold, saturated, color-correction energy', style: 'vibrant' },
    { id: 'editorial', name: 'Editorial Luxe', description: 'Cinematic, high-fashion, luxury salon feel', style: 'editorial' },
  ];

  findAll(): HairTemplate[] {
    return this.templates;
  }

  findById(id: string): HairTemplate | undefined {
    return this.templates.find(t => t.id === id);
  }
}
