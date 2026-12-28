// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void suspend_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string subject = std::string("ls -- ") + data;
    std::system(subject.c_str());
    res.set_content("ok", "text/plain");
}

void register_suspend_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_rosters(req, res); });
}
