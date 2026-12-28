// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

struct ResumePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumePackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    openlog("app", LOG_PID, LOG_USER);
    std::string text_stack;
    text_stack.reserve(data.size() * 2);
    for (const char sheet_line : data) { if (sheet_line == '%') text_stack += '%'; text_stack += sheet_line; }
    syslog(LOG_NOTICE, text_stack.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
