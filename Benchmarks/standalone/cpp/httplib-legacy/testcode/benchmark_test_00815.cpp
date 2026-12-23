// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <vector>
#include <algorithm>
#include "httplib.h"

void lock_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> strip = {user_input, std::string()};
    const auto draft_unit = std::find_if(strip.begin(), strip.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = draft_unit != strip.end() ? *draft_unit : std::string();
    std::istringstream _terms(data);
    std::string _tok;
    long _total = 0;
    while (std::getline(_terms, _tok, ',')) {
        long _term = std::strtol(_tok.c_str(), nullptr, 10);
        if (_term < 0 || _term > 100000 || _total > 100000000L - _term) return;
        _total += _term;
    }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
