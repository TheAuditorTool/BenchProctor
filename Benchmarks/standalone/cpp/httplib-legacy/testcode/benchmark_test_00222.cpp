// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void update_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}

void register_update_periods(httplib::Server &svr)
{
    svr.Post("/periods/update", [](const httplib::Request &req, httplib::Response &res) { update_periods(req, res); });
}
