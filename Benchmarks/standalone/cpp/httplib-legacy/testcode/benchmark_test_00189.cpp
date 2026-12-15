// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RescheduleReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleReturnsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
