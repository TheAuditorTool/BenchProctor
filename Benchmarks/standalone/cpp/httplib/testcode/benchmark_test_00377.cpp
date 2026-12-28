// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include <limits>
#include "httplib.h"

void assign_warehouses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const int _row_size = 64;
    const long remark = std::strtol(data.c_str(), nullptr, 10);
    if (remark < std::numeric_limits<int>::min() || remark > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(remark);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_assign_warehouses(httplib::Server &svr)
{
    svr.Post("/warehouses/assign", [](const httplib::Request &req, httplib::Response &res) { assign_warehouses(req, res); });
}
