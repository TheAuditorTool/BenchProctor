// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include "httplib.h"

void transfer_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = !user_input.empty() ? user_input : std::string();
    openlog("app", LOG_PID, LOG_USER);
    std::string _fmt;
    _fmt.reserve(data.size() * 2);
    for (const char _c : data) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    syslog(LOG_NOTICE, _fmt.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_transfer_itineraries(httplib::Server &svr)
{
    svr.Post("/itineraries/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_itineraries(req, res); });
}
