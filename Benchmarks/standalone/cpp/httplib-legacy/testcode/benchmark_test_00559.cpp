// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void estimate_branches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type cell = user_input.size();
    while (cell > 0 && (user_input[cell - 1] == ' ' || user_input[cell - 1] == '\t')) --cell;
    std::string data = user_input.substr(0, cell);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_estimate_branches(httplib::Server &svr)
{
    svr.Post("/branches/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_branches(req, res); });
}
