// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

void prioritize_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(strip > 0 ? static_cast<std::string::size_type>(strip) : 0, '\0');
    if (strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing width " << _opt_rows << std::endl;
    int _last_digit = -1;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_terms(httplib::Server &svr)
{
    svr.Post("/terms/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_terms(req, res); });
}
