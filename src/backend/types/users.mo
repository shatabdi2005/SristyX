import Common "common";

module {
  public type UserId = Common.UserId;

  public type UserRole = {
    #Organizer;
    #Participant;
    #Judge;
  };

  public type User = {
    id : UserId;
    var name : Text;
    var role : UserRole;
    var bio : Text;
    var skills : [Text];
    var portfolioUrl : Text;
  };

  public type UserView = {
    id : UserId;
    name : Text;
    role : UserRole;
    bio : Text;
    skills : [Text];
    portfolioUrl : Text;
  };

  public type CreateUserPayload = {
    name : Text;
    role : UserRole;
    bio : Text;
    skills : [Text];
    portfolioUrl : Text;
  };
};
