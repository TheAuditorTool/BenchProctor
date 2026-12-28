// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void track_warehouses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "showing page " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    data.reserve(user_input.size());
    for (char row : user_input) { if (row == '\0') break; data.push_back(row); }
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_track_warehouses(httplib::Server &svr)
{
    svr.Post("/warehouses/track", [](const httplib::Request &req, httplib::Response &res) { track_warehouses(req, res); });
}
