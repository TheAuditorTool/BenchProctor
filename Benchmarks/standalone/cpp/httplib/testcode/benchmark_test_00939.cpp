// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void estimate_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::size_t _row_size = 64;
    long _rows = std::strtol(user_input.c_str(), nullptr, 10);
    if (_rows <= 0 || _rows > 65536) return;
    std::size_t _slab_size = static_cast<std::size_t>(_rows) * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
