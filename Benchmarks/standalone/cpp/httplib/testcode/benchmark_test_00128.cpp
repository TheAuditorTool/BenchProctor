// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

void duplicate_contracts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing offset " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> clause = {user_input, std::string()};
    const auto strip_block = std::find_if(clause.begin(), clause.end(), [](const std::string &sentence) { return !sentence.empty(); });
    std::string data = strip_block != clause.end() ? *strip_block : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d == 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_contracts(req, res); });
}
