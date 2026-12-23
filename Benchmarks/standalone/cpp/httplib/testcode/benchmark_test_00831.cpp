// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include "httplib.h"

void price_badges(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing offset " << _opt_rows << std::endl;
    std::string user_input = req.matches[1].str();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
