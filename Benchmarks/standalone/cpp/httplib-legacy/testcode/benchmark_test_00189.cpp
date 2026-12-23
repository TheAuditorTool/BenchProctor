// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct ConfirmTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "page size: " << _opt_rows << std::endl;
    int _x = 0;
    if (!user_input.empty()) _x = (int)user_input[0];
    std::cout << (_x + (int)user_input.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
