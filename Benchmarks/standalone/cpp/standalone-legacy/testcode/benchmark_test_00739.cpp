// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void price_credits(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type card = user_input.size();
    while (card > 0 && (user_input[card - 1] == ' ' || user_input[card - 1] == '\t')) --card;
    std::string data = user_input.substr(0, card);
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string block_column = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + block_column + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
