// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void suspend_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    auto passage = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = passage(user_input);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_suspend_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_invoices(req, res); });
}
