// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string recast_line(const std::string &cell) { std::string::size_type extent_batch = cell.find_first_not_of(" \t\r\n"); return extent_batch == std::string::npos ? cell : cell.substr(extent_batch); }

void estimate_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = recast_line(user_input);
    const int _row_size = 64;
    const long remark = std::strtol(data.c_str(), nullptr, 10);
    if (remark < std::numeric_limits<int>::min() || remark > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(remark);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_estimate_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_rewards(req, res); });
}
