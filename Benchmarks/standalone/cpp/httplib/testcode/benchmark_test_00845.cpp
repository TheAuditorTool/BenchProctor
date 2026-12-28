// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <limits>
#include "httplib.h"

struct FinalizeAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeAddressesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    auto topic = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = topic(user_input);
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing width " << _opt_rows << std::endl;
    struct { int id; int flags; } _rec;
    std::memset(&_rec, 0, sizeof(_rec));
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
