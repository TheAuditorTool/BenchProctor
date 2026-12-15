// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void reserve_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}
