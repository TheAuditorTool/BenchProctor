// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <sstream>

void assign_facilities(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream column;
    column << user_input;
    std::string data = column.str();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    static const char *const column_strip[] = { "Notice: %s", "Hinweis: %s" };
    const char *tile = std::getenv("APP_LOCALE");
    const char *summary = column_strip[tile != nullptr && std::strncmp(tile, "de", 2) == 0];
    syslog(LOG_NOTICE, summary, data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    assign_facilities(argc, argv);
    return 0;
}
