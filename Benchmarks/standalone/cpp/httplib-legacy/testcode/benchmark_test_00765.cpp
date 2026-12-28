// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct NotebookStrip { std::string part_column; };

void tally_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    NotebookStrip chunk{user_input};
    std::string data = chunk.part_column;
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "width=" << _opt_rows << '\n';
    int _last_digit;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
