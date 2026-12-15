// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void rate_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_rate_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/rate", [](const httplib::Request &req, httplib::Response &res) { rate_drivers(req, res); });
}
