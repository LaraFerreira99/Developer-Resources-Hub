import { Pipe, PipeTransform } from '@angular/core';
import { Resource } from '../models/Resource';


@Pipe({ name: 'filterByCategory' })
export class FilterByCategoryPipe implements PipeTransform {
  transform(resources: Resource[], category: number): Resource[] {
    if (!resources) return [];
    if (!category || category === 0) return resources;
    return resources.filter(r => r.category === category);
  }
}
