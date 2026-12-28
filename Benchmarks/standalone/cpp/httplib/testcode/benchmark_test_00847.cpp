// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct PlanTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type passage = user_input.size();
    while (passage > 0 && (user_input[passage - 1] == ' ' || user_input[passage - 1] == '\t')) --passage;
    std::string data = user_input.substr(0, passage);
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size: " << _opt_rows << std::endl;
    size_t _n = data.size();
    int _mode;
    std::memset(&_mode, 0, sizeof(_mode));
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
