// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <map>

void list_courses(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> strip = {{"value", user_input}};
    const std::map<std::string, std::string> element_card = {{"value", ""}, {"mode", "plain"}};
    strip.insert(element_card.begin(), element_card.end());
    std::string data = strip["value"];
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string topic = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + topic + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
