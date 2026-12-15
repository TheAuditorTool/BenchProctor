// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

void plan_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(_parsed);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_plan_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/plan", [](const httplib::Request &req, httplib::Response &res) { plan_subscriptions(req, res); });
}
