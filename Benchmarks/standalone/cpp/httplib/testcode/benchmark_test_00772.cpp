// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct ApprovePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApprovePositionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + user_input.size());
    _head = nullptr;
    std::memcpy(_buf.data() + 7, user_input.c_str(), user_input.size() + 1);
    std::cout << _buf.data() << std::endl;
    res.set_content("ok", "text/plain");
}
