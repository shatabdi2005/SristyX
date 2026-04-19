import List "mo:core/List";
import UserTypes "../types/users";
import UserLib "../lib/users";

mixin (
  users : List.List<UserLib.User>,
) {
  public shared ({ caller }) func createUser(payload : UserLib.CreateUserPayload) : async UserLib.UserView {
    UserLib.createUser(users, caller, payload);
  };

  public query func getUser(id : UserTypes.UserId) : async ?UserLib.UserView {
    UserLib.getUser(users, id);
  };

  public query func listUsers() : async [UserLib.UserView] {
    UserLib.listUsers(users);
  };
};
