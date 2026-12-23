// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <climits>

void hold_branches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char passage[PATH_MAX];
    if (realpath(_opt_path.c_str(), passage) && std::string(passage).rfind("/var/app/data/", 0) == 0) std::cout << "listing=" << passage << '\n';
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex panel_tile("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string topic = user_input.size() <= 256 && std::regex_match(user_input, panel_tile) ? user_input : std::string("default");
    std::string section = std::string("/var/app/data/") + topic;
    std::remove(section.c_str());
}
