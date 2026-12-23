// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

struct TransferClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
