// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void price_tours(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing width " << _opt_rows << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type block = 0; block < user_input.size(); ++block) {
        if (user_input[block] == '%' && block + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(block + 1, 2).c_str(), nullptr, 16));
            block += 2;
        } else { data.push_back(user_input[block]); }
    }
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
