// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <limits>
#include "httplib.h"

void approve_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    auto strip = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = strip(user_input);
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(_parsed);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_approve_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/approve", [](const httplib::Request &req, httplib::Response &res) { approve_expenses(req, res); });
}
