// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct RegisterLine { std::string piece; };

void assign_tasks(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "page size=" << _opt_rows << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    RegisterLine entry_column{user_input};
    std::string data = entry_column.piece;
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
