// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void plan_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string _cmd = std::string("ls -- ") + data;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}

void register_plan_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/plan", [](const httplib::Request &req, httplib::Response &res) { plan_drivers(req, res); });
}
