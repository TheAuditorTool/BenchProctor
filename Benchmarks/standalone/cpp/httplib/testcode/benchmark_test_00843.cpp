// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void create_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    char _msg[256];
    static const char *const subject_row[] = { "Notice: %s", "Hinweis: %s" };
    const char *fragment_part = std::getenv("APP_LOCALE");
    const char *column_unit = subject_row[fragment_part != nullptr && std::strncmp(fragment_part, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), column_unit, user_input.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_create_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/create", [](const httplib::Request &req, httplib::Response &res) { create_bookings(req, res); });
}
