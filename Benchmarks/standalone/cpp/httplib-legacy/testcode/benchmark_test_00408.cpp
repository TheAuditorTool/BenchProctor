// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

struct TransferCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferCouponsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string clause = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string subject_stack = std::string("ls -- ") + clause;
    std::system(subject_stack.c_str());
    res.set_content("ok", "text/plain");
}
