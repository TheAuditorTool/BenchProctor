// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void archive_positions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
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
    char _msg[256];
    std::string passage;
    passage.reserve(data.size() * 2);
    for (const char draft_column : data) { if (draft_column == '%') passage += '%'; passage += draft_column; }
    std::snprintf(_msg, sizeof(_msg), passage.c_str());
    std::puts(_msg);
}
