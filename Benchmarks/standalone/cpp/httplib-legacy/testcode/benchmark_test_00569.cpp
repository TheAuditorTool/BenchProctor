// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void reconcile_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reconcile_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_deliveries(req, res); });
}
