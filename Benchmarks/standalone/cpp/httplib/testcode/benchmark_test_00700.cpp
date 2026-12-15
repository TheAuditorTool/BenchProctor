// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct ExtendPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendPortfoliosHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input.substr(0, 1048576);
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total;
    if (__builtin_mul_overflow(_qty, _unit_cents, &_total)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
