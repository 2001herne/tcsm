import { Routes } from '@angular/router';
import {ProfileSelect} from './Component/profile-select/profile-select';
import {BootScreen} from './Component/boot-screen/boot-screen';
import {Applicaton} from './Component/applicaton/applicaton';
import {ProfileDelete} from "./Component/delete-profile-component/profile-delete.component";
import {ProfileCreate} from "./Component/profile-create/profile-create";
import {ProfileEdit} from './Component/profile-edit/profile-edit';
import {ProfileRename} from './Component/profile-rename/profile-rename';
import {ProfileEditSequence} from './Component/profile-edit-sequence/profile-edit-sequence';
import {ProfileEditCombo} from './Component/profile-edit-combo/profile-edit-combo';
import {ProfileButtonSelect} from './Component/profile-button-select/profile-button-select';
import {ProfileLoaded} from './Component/profile-loaded/profile-loaded';

export const routes: Routes = [
  {path: "", component: BootScreen},
  {path: "Application", component: Applicaton, children: [
      {path: "ProfileSelect", component: ProfileSelect},
      {path: "ProfileDelete/:profileId", component: ProfileDelete},
      {path: "ProfileCreate", component: ProfileCreate},
      {path: "ProfileEdit/:profileId", component: ProfileEdit},
      {path: "ProfileEditSequence/:profileId/:mappingName", component: ProfileEditSequence},
      {path: "ProfileEditCombo/:profileId/:mappingName/:comboIndex", component: ProfileEditCombo},
      {path: "ProfileSelectButton/:profileId/:mappingName/:comboIndex/:comboInternalIndex", component: ProfileButtonSelect},
      {path: "ProfileLoaded/:profileId", component: ProfileLoaded},
      {path: "ProfileRename/:profileId", component: ProfileRename}
    ]}
];
