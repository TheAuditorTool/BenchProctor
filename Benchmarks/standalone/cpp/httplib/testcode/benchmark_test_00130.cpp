// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void hold_programs(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page=" << _opt_rows << '\n';
    std::string user_input = req.get_param_value("id");
    size_t _n = user_input.size();
    int _mode;
    bool outline_leaf = false;
    if (_n > 64) { _mode = 2; outline_leaf = true; }
    else if (_n > 0) { _mode = 1; outline_leaf = true; }
    if (outline_leaf) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
