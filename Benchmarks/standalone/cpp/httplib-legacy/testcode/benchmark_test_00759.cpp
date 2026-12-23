// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

void hold_campaigns(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input.substr(0, 1048576);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
