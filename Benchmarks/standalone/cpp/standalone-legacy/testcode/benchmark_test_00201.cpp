// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void restore_periods(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int portion = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(portion > 0 ? static_cast<std::string::size_type>(portion) : 0, '\0');
    if (portion > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    bool extent_part = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') extent_part = false;
    if (!extent_part) return;
    std::string part = data;
    std::string _loc = part;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}
