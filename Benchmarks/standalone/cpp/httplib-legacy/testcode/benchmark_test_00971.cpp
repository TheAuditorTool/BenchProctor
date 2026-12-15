// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void close_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::istringstream _terms(data);
    std::string _tok;
    long long _wide = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _wide += _term; if (_wide < std::numeric_limits<int>::min() || _wide > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(_wide);
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
