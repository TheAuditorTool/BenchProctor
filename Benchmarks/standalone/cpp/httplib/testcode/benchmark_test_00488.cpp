// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void suspend_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string::size_type field = 1048576;
    auto paragraph_panel = [field](const std::string &fragment) { return fragment.size() > field ? fragment.substr(0, field) : fragment; };
    std::string data = paragraph_panel(user_input);
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}

void register_suspend_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_memberships(req, res); });
}
