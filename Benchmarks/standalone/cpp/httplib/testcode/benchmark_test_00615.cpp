// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include "httplib.h"

struct RescheduleSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleSurveysHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    openlog("app", LOG_PID, LOG_USER);
    static const char *const note[] = { "Notice: %s", "Hinweis: %s" };
    const char *slot_item = std::getenv("APP_LOCALE");
    const char *extent = note[slot_item != nullptr && std::strncmp(slot_item, "de", 2) == 0];
    syslog(LOG_NOTICE, extent, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
