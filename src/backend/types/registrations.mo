import Common "common";

module {
  public type RegistrationId = Common.RegistrationId;
  public type UserId = Common.UserId;
  public type EventId = Common.EventId;
  public type Timestamp = Common.Timestamp;

  public type RegistrationStatus = {
    #Approved;
    #Pending;
    #Rejected;
  };

  public type Registration = {
    id : RegistrationId;
    userId : UserId;
    eventId : EventId;
    var status : RegistrationStatus;
    name : Text;
    email : Text;
    githubUrl : Text;
    skills : Text;
    bio : Text;
    utrId : Text;
    screenshotUrl : Text;
    timestamp : Timestamp;
  };

  public type RegistrationView = {
    id : RegistrationId;
    userId : UserId;
    eventId : EventId;
    status : RegistrationStatus;
    name : Text;
    email : Text;
    githubUrl : Text;
    skills : Text;
    bio : Text;
    utrId : Text;
    screenshotUrl : Text;
    timestamp : Timestamp;
  };

  public type CreateRegistrationPayload = {
    eventId : EventId;
    name : Text;
    email : Text;
    githubUrl : Text;
    skills : Text;
    bio : Text;
    utrId : Text;
    screenshotUrl : Text;
  };

  public type Stats = {
    totalEvents : Nat;
    totalRegistrations : Nat;
    approvedCount : Nat;
    pendingCount : Nat;
    rejectedCount : Nat;
  };
};
