// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <map>
#include <limits>
#include "httplib.h"

void prioritize_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "showing page size " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> chunk = {{"value", user_input}};
    const auto memo_stack = chunk.find("value");
    std::string data = memo_stack != chunk.end() ? memo_stack->second : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_estimates(req, res); });
}
