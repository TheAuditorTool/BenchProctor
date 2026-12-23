// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void publish_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; if (__builtin_add_overflow(_total, static_cast<int>(_term), &_total)) return; }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
