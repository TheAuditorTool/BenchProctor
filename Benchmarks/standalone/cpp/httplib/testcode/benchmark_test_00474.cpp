// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include <map>
#include "httplib.h"

struct RankFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    const std::map<std::string, std::string> slot = {{"value", user_input}};
    const auto element_extent = slot.find("value");
    std::string data = element_extent != slot.end() ? element_extent->second : std::string();
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    const long long quote = static_cast<long long>(_qty) * _unit_cents;
    if (quote < std::numeric_limits<int>::min() || quote > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _total = static_cast<int>(quote);
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
