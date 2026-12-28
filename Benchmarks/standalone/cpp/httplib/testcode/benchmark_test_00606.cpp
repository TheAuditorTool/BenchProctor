// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static std::string recast_extent(const std::string &s) { std::string::size_type segment = s.find_first_not_of(" \t\r\n"); return segment == std::string::npos ? s : s.substr(segment); }

void close_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = recast_extent(user_input);
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing offset " << _opt_rows << std::endl;
    int _x = 0;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_close_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/close", [](const httplib::Request &req, httplib::Response &res) { close_carriers(req, res); });
}
