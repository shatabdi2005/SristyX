import List "mo:core/List";
import Types "../types/users";

module {
  public type User = Types.User;
  public type UserView = Types.UserView;
  public type CreateUserPayload = Types.CreateUserPayload;
  public type UserRole = Types.UserRole;

  public func toView(self : User) : UserView {
    {
      id = self.id;
      name = self.name;
      role = self.role;
      bio = self.bio;
      skills = self.skills;
      portfolioUrl = self.portfolioUrl;
    };
  };

  public func new(id : Types.UserId, payload : CreateUserPayload) : User {
    {
      id;
      var name = payload.name;
      var role = payload.role;
      var bio = payload.bio;
      var skills = payload.skills;
      var portfolioUrl = payload.portfolioUrl;
    };
  };

  public func getUser(users : List.List<User>, id : Types.UserId) : ?UserView {
    switch (users.find(func(u : User) : Bool { u.id == id })) {
      case (?u) ?toView(u);
      case null null;
    };
  };

  public func listUsers(users : List.List<User>) : [UserView] {
    users.map<User, UserView>(func(u) { toView(u) }).toArray();
  };

  public func createUser(users : List.List<User>, id : Types.UserId, payload : CreateUserPayload) : UserView {
    let user = new(id, payload);
    users.add(user);
    toView(user);
  };
};
