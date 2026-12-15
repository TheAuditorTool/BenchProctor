// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct Payload { std::string value; };

void cancel_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    Payload _pd{user_input};
    std::string data = _pd.value;
    bool _same_site = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') _same_site = false;
    if (!_same_site) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::string _loc = arg;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
