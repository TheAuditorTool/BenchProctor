// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ReconcilePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcilePromotionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
