// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <functional>
#include "httplib.h"

void summarize_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    auto record = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = record(user_input);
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
