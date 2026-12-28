// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void notify_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const int _rec_size = 64;
    const long row = std::strtol(data.c_str(), nullptr, 10);
    if (row < std::numeric_limits<int>::min() || row > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(row);
    int _bytes;
    if (__builtin_mul_overflow(_count, _rec_size, &_bytes) || _bytes <= 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
