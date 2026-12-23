// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void rate_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(_parsed);
    int _bytes;
    if (__builtin_mul_overflow(_count, _rec_size, &_bytes) || _bytes <= 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}

void register_rate_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/rate", [](const httplib::Request &req, httplib::Response &res) { rate_subscriptions(req, res); });
}
