// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void activate_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "offset: " << _opt_rows << std::endl;
    int _last_digit;
    bool passage = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; passage = true; }
    if (passage) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
