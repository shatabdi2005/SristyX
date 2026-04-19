import List "mo:core/List";
import Common "../types/common";
import UserTypes "../types/users";
import EventTypes "../types/events";
import RegTypes "../types/registrations";
import SeedLib "../lib/seed";

mixin (
  users : List.List<UserTypes.User>,
  events : List.List<EventTypes.Event>,
  registrations : List.List<RegTypes.Registration>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func initSeedData() : async Text {
    let (newEventId, newRegId) = SeedLib.initSeedData(
      users,
      events,
      registrations,
      counters.nextEventId,
      counters.nextRegistrationId,
    );
    counters.nextEventId := newEventId;
    counters.nextRegistrationId := newRegId;
    "Seed data initialized successfully";
  };
};
