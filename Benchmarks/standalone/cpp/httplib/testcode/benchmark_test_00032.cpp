// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void pin_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::istringstream _terms(user_input);
    std::string _tok;
    long long sheet = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; sheet += _term; if (sheet < std::numeric_limits<int>::min() || sheet > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(sheet);
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
