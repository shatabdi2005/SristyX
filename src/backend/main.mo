import List "mo:core/List";
import Common "types/common";
import UserTypes "types/users";
import EventTypes "types/events";
import RegTypes "types/registrations";
import UsersApi "mixins/users-api";
import EventsApi "mixins/events-api";
import RegistrationsApi "mixins/registrations-api";
import SeedApi "mixins/seed-api";

actor {
  let users = List.empty<UserTypes.User>();
  let events = List.empty<EventTypes.Event>();
  let registrations = List.empty<RegTypes.Registration>();
  let counters : Common.Counters = {
    var nextEventId = 1;
    var nextRegistrationId = 1;
  };

  include UsersApi(users);
  include EventsApi(events, counters);
  include RegistrationsApi(registrations, events, counters);
  include SeedApi(users, events, registrations, counters);
};
