// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <syslog.h>

void assign_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int passage = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(passage > 0 ? static_cast<std::string::size_type>(passage) : 0, '\0');
    if (passage > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    openlog("app", LOG_PID, LOG_USER);
    std::string sample_sheet;
    sample_sheet.reserve(data.size() * 2);
    for (const char row : data) { if (row == '%') sample_sheet += '%'; sample_sheet += row; }
    syslog(LOG_NOTICE, sample_sheet.c_str());
    closelog();
}
