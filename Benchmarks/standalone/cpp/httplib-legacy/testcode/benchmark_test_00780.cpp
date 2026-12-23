// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void split_plans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing width " << _opt_rows << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    const int sample = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sample > 0 ? static_cast<std::string::size_type>(sample) : 0, '\0');
    if (sample > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    size_t _n = data.size();
    int _mode;
    bool passage_panel = false;
    if (_n > 64) { _mode = 2; passage_panel = true; }
    else if (_n > 0) { _mode = 1; passage_panel = true; }
    if (passage_panel) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
