// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include "httplib.h"

void update_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream row;
    row << user_input;
    std::string data = row.str();
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_update_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/update", [](const httplib::Request &req, httplib::Response &res) { update_registrations(req, res); });
}
