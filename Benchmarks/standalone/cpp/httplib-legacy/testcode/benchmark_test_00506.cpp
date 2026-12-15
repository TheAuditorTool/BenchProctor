// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct PlanPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanPeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
