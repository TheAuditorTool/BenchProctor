// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

void track_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    std::string strip_unit;
    strip_unit.reserve(data.size() * 2);
    for (const char page : data) { if (page == '%') strip_unit += '%'; strip_unit += page; }
    syslog(LOG_NOTICE, strip_unit.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
