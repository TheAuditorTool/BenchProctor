// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void assign_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    int _x;
    bool _x_set = false;
    if (!data.empty()) { _x = (int)data[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
