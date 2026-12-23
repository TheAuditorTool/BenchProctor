// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

struct HoldInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldInspectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::istringstream _terms(user_input);
    std::string _tok;
    long long draft = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; draft += _term; if (draft < std::numeric_limits<int>::min() || draft > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(draft);
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
