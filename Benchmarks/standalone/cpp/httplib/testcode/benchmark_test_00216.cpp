// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reconcile_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = cpp_own(user_input);
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, data);
        _at += data.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_reconcile_periods(httplib::Server &svr)
{
    svr.Post("/periods/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_periods(req, res); });
}
