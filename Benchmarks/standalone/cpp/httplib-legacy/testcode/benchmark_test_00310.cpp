// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void estimate_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_packages(httplib::Server &svr)
{
    svr.Post("/packages/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_packages(req, res); });
}
