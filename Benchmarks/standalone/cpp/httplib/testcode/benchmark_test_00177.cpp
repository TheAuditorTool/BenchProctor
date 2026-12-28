// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void reschedule_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "offset: " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type heading = user_input.size();
    while (heading > 0 && (user_input[heading - 1] == ' ' || user_input[heading - 1] == '\t')) --heading;
    std::string data = user_input.substr(0, heading);
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reschedule_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_parcels(req, res); });
}
