// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void detail_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_detail_prices(httplib::Server &svr)
{
    svr.Post("/prices/detail", [](const httplib::Request &req, httplib::Response &res) { detail_prices(req, res); });
}
