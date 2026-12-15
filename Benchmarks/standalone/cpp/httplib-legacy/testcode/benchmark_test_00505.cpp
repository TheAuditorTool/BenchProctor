// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include "httplib.h"

void settle_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    const long _unit_cents = 1999;
    long _qty = std::strtol(data.c_str(), nullptr, 10);
    if (_qty < 0 || _qty > 100000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    long _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/settle", [](const httplib::Request &req, httplib::Response &res) { settle_invoices(req, res); });
}
