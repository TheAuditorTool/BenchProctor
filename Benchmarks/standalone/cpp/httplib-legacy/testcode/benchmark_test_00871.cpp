// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include "httplib.h"

void reschedule_purchases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "width=" << _opt_rows << '\n';
    std::string user_input = req.get_param_value("id");
    std::ostringstream block;
    block << user_input;
    std::string data = block.str();
    int _last_digit;
    std::memset(&_last_digit, 0, sizeof(_last_digit));
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
