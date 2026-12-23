// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <functional>
#include <limits>
#include "httplib.h"

struct ApproveMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing page " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
