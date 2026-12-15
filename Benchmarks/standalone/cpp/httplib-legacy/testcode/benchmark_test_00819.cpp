// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void restore_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + user_input.size());
    std::memcpy(_buf.data() + 7, user_input.c_str(), user_input.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}
