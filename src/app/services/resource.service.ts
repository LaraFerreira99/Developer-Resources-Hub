import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Resource } from "../models/Resource";
import { v4 as uuidv4 } from 'uuid';

@Injectable({
    providedIn: "root"
})


export class ResourceService{

    private _resources$ = new BehaviorSubject<Resource[]>([
        {
          id: uuidv4(),
          title: 'Angular Material Documentation',
          url: 'https://v19.material.angular.dev/',
          category: 1, 
          rating: 5
        },
        {
          id: uuidv4(),
          title: 'Google Fonts',
          url: 'https://fonts.google.com/',
          category: 1,
          rating: 4
        },
        {
          id: uuidv4(),
          title: 'Node.js Official Docs',
          url: 'https://nodejs.org/en/docs/',
          category: 2,
          rating: 4
        },
        {
          id: uuidv4(),
          title: 'Docker Documentation',
          url: 'https://docs.docker.com/',
          category: 3,
          rating: 3
        }
      ]);
    
      resources$ = this._resources$.asObservable();

      getResourcesSnapshot(): Resource[] {
        return this._resources$.getValue();
      }
    
      addResource(resource: Omit<Resource, 'id' | 'rating'>) {
        const newRes: Resource = {
          id: uuidv4(),
          rating: 0,
          ...resource
        };
        this._resources$.next([...this.getResourcesSnapshot(), newRes]);
      }
    
      updateResource(updated: Resource) {
        const list = this.getResourcesSnapshot().map(r => r.id === updated.id ? {...r, ...updated } : r);
        this._resources$.next(list);
      }
    
      deleteResource(id: string) {
        const list = this.getResourcesSnapshot().filter(r => r.id !== id);
        this._resources$.next(list);
      }
    
      setRating(id: string, rating: number) {
        const list = this.getResourcesSnapshot().map(r => r.id === id ? { ...r, rating } : r);
        this._resources$.next(list);
      }
    
      getById(id: string): Resource | undefined {
        return this.getResourcesSnapshot().find(r => r.id === id);
      }

}