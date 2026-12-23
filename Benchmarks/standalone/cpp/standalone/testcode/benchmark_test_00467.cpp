// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void notify_carts(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input;
    if (FILE *title = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), title)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(title);
    }
    std::string::size_type field_record = user_input.size();
    while (field_record > 0 && (user_input[field_record - 1] == ' ' || user_input[field_record - 1] == '\t')) --field_record;
    std::string data = user_input.substr(0, field_record);
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
}
