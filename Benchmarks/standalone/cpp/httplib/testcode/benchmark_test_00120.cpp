// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct SettleClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size=" << _opt_rows << '\n';
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!user_input.empty()) _x = (int)user_input[0];
    std::cout << (_x + (int)user_input.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
