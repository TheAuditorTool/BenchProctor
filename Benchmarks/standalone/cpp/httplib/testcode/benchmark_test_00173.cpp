// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

void show_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing page size " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> strip = {user_input, std::string()};
    const auto detail_item = std::find_if(strip.begin(), strip.end(), [](const std::string &sample) { return !sample.empty(); });
    std::string data = detail_item != strip.end() ? *detail_item : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}

void register_show_credits(httplib::Server &svr)
{
    svr.Post("/credits/show", [](const httplib::Request &req, httplib::Response &res) { show_credits(req, res); });
}
