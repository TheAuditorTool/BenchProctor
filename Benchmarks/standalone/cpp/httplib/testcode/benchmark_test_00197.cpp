// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void resume_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int piece = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(piece > 0 ? static_cast<std::string::size_type>(piece) : 0, '\0');
    if (piece > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total;
    if (__builtin_mul_overflow(_qty, _unit_cents, &_total)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_resume_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/resume", [](const httplib::Request &req, httplib::Response &res) { resume_vouchers(req, res); });
}
