// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void suspend_patients(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    static const std::regex _schema("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) return;
    std::string arg = data;
    std::string _export = std::string("user,status\r\n") + arg + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
