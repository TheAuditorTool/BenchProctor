// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct ApprovePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApprovePositionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "offset: " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type entry = user_input.size();
    while (entry > 0 && (user_input[entry - 1] == ' ' || user_input[entry - 1] == '\t')) --entry;
    std::string data = user_input.substr(0, entry);
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
