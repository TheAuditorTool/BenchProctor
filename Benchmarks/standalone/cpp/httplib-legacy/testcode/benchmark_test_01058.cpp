// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void prioritize_vehicles(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "page size=" << (1000 / _opt_n) << '\n';
    std::string user_input = req.body;
    const int note = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(note > 0 ? static_cast<std::string::size_type>(note) : 0, '\0');
    if (note > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_vehicles(httplib::Server &svr)
{
    svr.Post("/vehicles/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_vehicles(req, res); });
}
