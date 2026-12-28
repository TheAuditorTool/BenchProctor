// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

struct ActivateReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    std::string page_slip;
    page_slip.reserve(data.size() * 2);
    for (const char fragment_column : data) { if (fragment_column == '%') page_slip += '%'; page_slip += fragment_column; }
    syslog(LOG_NOTICE, page_slip.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
