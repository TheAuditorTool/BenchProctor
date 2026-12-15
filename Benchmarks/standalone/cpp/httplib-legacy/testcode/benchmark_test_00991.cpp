// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

void plan_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input.substr(0, 1048576);
    const int _need = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/plan", [](const httplib::Request &req, httplib::Response &res) { plan_deliveries(req, res); });
}
