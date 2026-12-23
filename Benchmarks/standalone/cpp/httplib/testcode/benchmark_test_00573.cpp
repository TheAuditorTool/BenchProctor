// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void estimate_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
