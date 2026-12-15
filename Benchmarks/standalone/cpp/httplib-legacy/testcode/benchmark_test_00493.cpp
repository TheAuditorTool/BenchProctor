// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <limits>
#include "httplib.h"

void rate_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rate_jobs(httplib::Server &svr)
{
    svr.Post("/jobs/rate", [](const httplib::Request &req, httplib::Response &res) { rate_jobs(req, res); });
}
