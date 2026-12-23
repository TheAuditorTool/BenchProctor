// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void assign_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    std::string _opt = req.get_header_value("X-Client-Id");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-client=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_assign_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/assign", [](const httplib::Request &req, httplib::Response &res) { assign_fulfillments(req, res); });
}
