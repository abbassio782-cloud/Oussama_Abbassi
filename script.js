rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid))
        && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == "admin";
    }

    match /admins/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if false;
    }

    match /czff_squads/{squadId} {
      allow read: if true;
      allow create, delete: if isAdmin();

      allow update: if isAdmin()
        || (
          request.resource.data.diff(resource.data).affectedKeys().hasOnly(["registered"])
          && resource.data.registered == false
          && request.resource.data.registered == true
          && getAfter(
            /databases/$(database)/documents/czff_registrations/$(squadId)
          ).data.squadId == squadId
        );
    }

    match /czff_registrations/{registrationId} {
      allow read, update, delete: if isAdmin();

      allow create: if
        request.resource.data.squadId == registrationId
        && request.resource.data.status == "pending"
        && request.resource.data.players is list
        && request.resource.data.players.size() == 4
        && getAfter(
          /databases/$(database)/documents/czff_squads/$(registrationId)
        ).data.registered == true;
    }
  }
}
