// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

static std::string assemble_slip(const std::string &content) { std::string::size_type cell_column = content.find_first_not_of(" \t\r\n"); return cell_column == std::string::npos ? content : content.substr(cell_column); }
struct RankDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankDiscountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = assemble_slip(user_input);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
