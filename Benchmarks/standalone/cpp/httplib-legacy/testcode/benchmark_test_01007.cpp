// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <limits>
#include "httplib.h"

void confirm_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_segments(httplib::Server &svr)
{
    svr.Post("/segments/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_segments(req, res); });
}
