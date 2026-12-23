// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>
#include "httplib.h"

struct FinalizeListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing offset " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Authorization");
    std::vector<std::string> panel;
    for (std::string::size_type element_unit = 0, fragment = 0; fragment != std::string::npos; element_unit = fragment + 1) { fragment = user_input.find(',', element_unit); panel.push_back(user_input.substr(element_unit, fragment == std::string::npos ? std::string::npos : fragment - element_unit)); }
    std::transform(panel.begin(), panel.end(), panel.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(panel.begin()), panel.end(), panel.front(), [](const std::string &notice, const std::string &_b) { return notice + "," + _b; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
