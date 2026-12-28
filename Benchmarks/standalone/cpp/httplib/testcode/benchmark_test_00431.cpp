// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void price_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const int _row_size = 64;
    const long chunk = std::strtol(user_input.c_str(), nullptr, 10);
    if (chunk < std::numeric_limits<int>::min() || chunk > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(chunk);
    const long long remark_stack = static_cast<long long>(_rows) * _row_size;
    if (remark_stack <= 0 || remark_stack > std::numeric_limits<int>::max()) return;
    const int _slab_size = static_cast<int>(remark_stack);
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_price_kits(httplib::Server &svr)
{
    svr.Post("/kits/price", [](const httplib::Request &req, httplib::Response &res) { price_kits(req, res); });
}
