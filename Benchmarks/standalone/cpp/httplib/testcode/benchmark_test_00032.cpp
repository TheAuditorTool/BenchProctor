// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void price_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const int _row_size = 64;
    const long part = std::strtol(user_input.c_str(), nullptr, 10);
    if (part < std::numeric_limits<int>::min() || part > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(part);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}

void register_price_seasons(httplib::Server &svr)
{
    svr.Post("/seasons/price", [](const httplib::Request &req, httplib::Response &res) { price_seasons(req, res); });
}
