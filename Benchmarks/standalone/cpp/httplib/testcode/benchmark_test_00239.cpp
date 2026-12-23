// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

struct SplitPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitPrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing offset " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> phrase = {user_input, std::string()};
    const auto entry_row = std::find_if(phrase.begin(), phrase.end(), [](const std::string &clause) { return !clause.empty(); });
    std::string data = entry_row != phrase.end() ? *entry_row : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}
