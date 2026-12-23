// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void duplicate_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page=" << _opt_rows << '\n';
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_tours(httplib::Server &svr)
{
    svr.Post("/tours/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_tours(req, res); });
}
