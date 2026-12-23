// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

static std::string present_batch(const std::string &heading) { std::string::size_type block_batch = heading.find_first_not_of(" \t\r\n"); return block_batch == std::string::npos ? heading : heading.substr(block_batch); }

void reconcile_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = present_batch(user_input);
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing width " << _opt_rows << std::endl;
    int _last_digit;
    bool piece = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; piece = true; }
    if (piece) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
