import {ChangeDetectorRef, Injectable} from '@angular/core';
import {Observable, ReplaySubject} from 'rxjs';
import {Profile, ProfileData} from '../model/Profile';
import {ButtonMappingTable} from '../model/Button';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {

  private profilesSubject = new ReplaySubject<Profile[]>(1);

  private readonly profiles: Map<string, Profile> = new Map()

  constructor() {
    let profiles = localStorage.getItem("profiles")
    if (profiles != null) {
      this.profiles = (JSON.parse(profiles) as ProfileData[])
        .map((profile) => new Profile(profile.id, profile.name, profile.buttons))
        .reduce((accumulator: Map<string, Profile>, current: Profile) => {
          accumulator.set(current.id, current);
          return accumulator;
        }, new Map<string, Profile>())
    }
    this.profilesSubject.next(Array.from(this.profiles.values()))
  }

  private updateLocalStorage() {
    let profiles = Array.from(this.profiles.values())

    localStorage.setItem("profiles", JSON.stringify(profiles))
  }

  createNew(profileName: string) {
    let id = String(Date.now())

    this.profiles.set(id, new Profile(
      id, profileName, {
        D_DOWN: [{
          mapping: ["D_LEFT", "D_RIGHT"],
          delayMs: 0
        }],
        D_LEFT: [{
          mapping: ["D_DOWN"],
          delayMs: 100
        }, {
          mapping: ["D_DOWN"],
          delayMs: 200
        }, {
          mapping: ["D_DOWN"],
          delayMs: 300
        }, {
          mapping: ["D_DOWN"],
          delayMs: 400
        }, {
          mapping: ["D_DOWN"],
          delayMs: 500
        }, {
          mapping: ["D_DOWN"],
          delayMs: 600
        }, {
          mapping: ["D_DOWN"],
          delayMs: 700
        }, {
          mapping: ["D_DOWN"],
          delayMs: 800
        }]
      }
    ))
    this.profilesSubject.next(Array.from(this.profiles.values()))
    this.updateLocalStorage()
    return id;
  }

  getProfiles(): Observable<Profile[]> {
    return this.profilesSubject.asObservable();
  }

  delete(profileToDelete: Profile) {
    this.profiles.delete(profileToDelete.id)
    this.profilesSubject.next(Array.from(this.profiles.values()))
    this.updateLocalStorage()
  }

  getProfile(profileId: string) {
    return this.profiles.get(profileId)
  }

  writeProfile(profile: Profile) {
    this.profiles.set(profile.id, profile)
    this.updateLocalStorage()
  }
}

