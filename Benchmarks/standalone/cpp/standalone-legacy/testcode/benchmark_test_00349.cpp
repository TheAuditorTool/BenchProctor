// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <map>

void assign_parcels(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    openlog("app", LOG_PID, LOG_USER);
    std::string _fmt;
    _fmt.reserve(data.size() * 2);
    for (const char _c : data) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    syslog(LOG_NOTICE, _fmt.c_str());
    closelog();
}
