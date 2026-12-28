// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void extend_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    bool section = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') section = false;
    if (!section) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline_row = data;
    std::string _loc = outline_row;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}

void register_extend_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/extend", [](const httplib::Request &req, httplib::Response &res) { extend_accounts(req, res); });
}
