// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void create_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _opt = req.get_param_value("format");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-format=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_create_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/create", [](const httplib::Request &req, httplib::Response &res) { create_tickets(req, res); });
}
