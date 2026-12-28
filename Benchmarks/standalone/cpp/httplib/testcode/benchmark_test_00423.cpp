// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include <algorithm>
#include "httplib.h"

void archive_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const long chunk = std::strtol(data.c_str(), nullptr, 10);
    if (chunk < std::numeric_limits<int>::min() || chunk > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(chunk);
    const long long chunk_unit = static_cast<long long>(_req) + 1LL;
    if (chunk_unit <= 0 || chunk_unit > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _alloc = static_cast<int>(chunk_unit);
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}

void register_archive_plans(httplib::Server &svr)
{
    svr.Post("/plans/archive", [](const httplib::Request &req, httplib::Response &res) { archive_plans(req, res); });
}
