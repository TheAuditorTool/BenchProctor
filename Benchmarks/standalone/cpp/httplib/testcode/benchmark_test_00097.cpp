// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct ReconcileExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string _opt = req.get_param_value("format");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing format " << _opt_text.data() << std::endl;
    char _dst[16];
    size_t _n = user_input.size();
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    std::memcpy(_dst, user_input.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
