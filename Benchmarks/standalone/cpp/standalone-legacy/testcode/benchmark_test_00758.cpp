// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <functional>

void archive_units(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
}
