// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <limits>
#include "httplib.h"

void submit_payments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing width " << _opt_rows << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    struct { int id; int flags; } _rec;
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!user_input.empty()) _rec.flags = user_input.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_payments(httplib::Server &svr)
{
    svr.Post("/payments/submit", [](const httplib::Request &req, httplib::Response &res) { submit_payments(req, res); });
}
