// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void reserve_workorders(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    static const std::regex _rd("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string arg = std::regex_replace(data.substr(0, 1024), _rd, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", arg.c_str()); std::fclose(_log); }
}
