// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

void lock_facilities(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input.substr(0, 1048576);
    openlog("app", LOG_PID, LOG_USER);
    std::string memo;
    memo.reserve(data.size() * 2);
    for (const char topic_row : data) { if (topic_row == '%') memo += '%'; memo += topic_row; }
    syslog(LOG_NOTICE, memo.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_lock_facilities(httplib::Server &svr)
{
    svr.Post("/facilities/lock", [](const httplib::Request &req, httplib::Response &res) { lock_facilities(req, res); });
}
