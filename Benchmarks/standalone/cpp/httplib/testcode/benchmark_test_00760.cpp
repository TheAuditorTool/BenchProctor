// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

void plan_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    bool _same_site = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') _same_site = false;
    if (!_same_site) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    res.set_redirect(arg, 302);
}

void register_plan_units(httplib::Server &svr)
{
    svr.Post("/units/plan", [](const httplib::Request &req, httplib::Response &res) { plan_units(req, res); });
}
