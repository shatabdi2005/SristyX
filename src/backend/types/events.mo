import Common "common";

module {
  public type EventId = Common.EventId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type RegistrationType = {
    #Open;
    #ApprovalBased;
  };

  public type Event = {
    id : EventId;
    var title : Text;
    var description : Text;
    var date : Text;
    var capacity : Nat;
    var registeredCount : Nat;
    var registrationType : RegistrationType;
    createdBy : UserId;
    var category : Text;
  };

  public type EventView = {
    id : EventId;
    title : Text;
    description : Text;
    date : Text;
    capacity : Nat;
    registeredCount : Nat;
    registrationType : RegistrationType;
    createdBy : UserId;
    category : Text;
  };

  public type CreateEventPayload = {
    title : Text;
    description : Text;
    date : Text;
    capacity : Nat;
    registrationType : RegistrationType;
    category : Text;
  };

  public type UpdateEventPayload = {
    title : Text;
    description : Text;
    date : Text;
    capacity : Nat;
    registrationType : RegistrationType;
    category : Text;
  };
};
