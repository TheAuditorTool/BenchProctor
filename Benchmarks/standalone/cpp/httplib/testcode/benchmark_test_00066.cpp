// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include "httplib.h"

struct ScheduleCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleCarriersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    if (!user_input.empty()) data = user_input;
    openlog("app", LOG_PID, LOG_USER);
    std::string _fmt;
    _fmt.reserve(data.size() * 2);
    for (const char _c : data) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    syslog(LOG_NOTICE, _fmt.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
