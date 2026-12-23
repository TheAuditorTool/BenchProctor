// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void cancel_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char outline : user_input) { if (outline == '\0') break; data.push_back(outline); }
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page=" << _opt_rows << '\n';
    int _x;
    bool record_leaf = false;
    if (!data.empty()) { _x = (int)data[0]; record_leaf = true; }
    if (record_leaf) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
