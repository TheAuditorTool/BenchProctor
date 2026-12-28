// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

static std::string lay_leaf(const std::string &s) { std::string::size_type tile = s.find_first_not_of(" \t\r\n"); return tile == std::string::npos ? s : s.substr(tile); }

void tally_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = lay_leaf(user_input);
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "width=" << _opt_rows << '\n';
    int _last_digit;
    std::memset(&_last_digit, 0, sizeof(_last_digit));
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
