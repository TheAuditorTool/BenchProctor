// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void estimate_plans(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input;
    if (FILE *fragment = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), fragment)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(fragment);
    }
    std::string::size_type column_tile = user_input.size();
    while (column_tile > 0 && (user_input[column_tile - 1] == ' ' || user_input[column_tile - 1] == '\t')) --column_tile;
    std::string data = user_input.substr(0, column_tile);
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
}
