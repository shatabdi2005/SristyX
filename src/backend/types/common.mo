module {
  public type UserId = Principal;
  public type EventId = Nat;
  public type RegistrationId = Nat;
  public type Timestamp = Int;

  public type Counters = {
    var nextEventId : Nat;
    var nextRegistrationId : Nat;
  };
};
