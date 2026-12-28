// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

struct RestoreAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreAllocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing page size " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> heading = {user_input, std::string()};
    const auto outline_batch = std::find_if(heading.begin(), heading.end(), [](const std::string &strip) { return !strip.empty(); });
    std::string data = outline_batch != heading.end() ? *outline_batch : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
