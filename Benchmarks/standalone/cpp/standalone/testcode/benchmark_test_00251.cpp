// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <map>

void rate_registrations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> clause = {{"value", user_input}};
    const std::map<std::string, std::string> card_leaf = {{"value", ""}, {"mode", "plain"}};
    clause.insert(card_leaf.begin(), card_leaf.end());
    std::string data = clause["value"];
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string excerpt_page = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + excerpt_page + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}

int main(int argc, char **argv)
{
    rate_registrations(argc, argv);
    return 0;
}
