// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include <map>
#include "httplib.h"

void cancel_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(_parsed);
    const long long _wide = static_cast<long long>(_rows) * _row_size;
    if (_wide <= 0 || _wide > std::numeric_limits<int>::max()) return;
    const int _slab_size = static_cast<int>(_wide);
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_cancel_venues(httplib::Server &svr)
{
    svr.Post("/venues/cancel/(.+)", [](const httplib::Request &req, httplib::Response &res) { cancel_venues(req, res); });
}
