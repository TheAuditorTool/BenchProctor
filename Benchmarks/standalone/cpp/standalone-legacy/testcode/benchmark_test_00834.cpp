// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void show_plans(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int part = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(part > 0 ? static_cast<std::string::size_type>(part) : 0, '\0');
    if (part > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}
