// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <stdexcept>
#include <limits>
#include "httplib.h"

struct RestoreDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
