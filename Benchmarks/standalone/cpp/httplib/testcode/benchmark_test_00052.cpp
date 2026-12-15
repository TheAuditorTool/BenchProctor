// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include <algorithm>
#include "httplib.h"

void batch_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::istringstream _terms(data);
    std::string _tok;
    long long _wide = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _wide += _term; if (_wide < std::numeric_limits<int>::min() || _wide > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(_wide);
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
