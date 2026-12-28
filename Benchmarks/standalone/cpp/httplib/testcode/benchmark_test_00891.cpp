// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void assign_payouts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "page: " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.body;
    const int tile_record = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(tile_record > 0 ? static_cast<std::string::size_type>(tile_record) : 0, '\0');
    if (tile_record > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_assign_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/assign", [](const httplib::Request &req, httplib::Response &res) { assign_payouts(req, res); });
}
