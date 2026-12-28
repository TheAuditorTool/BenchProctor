// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include "httplib.h"

void price_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::size_t _row_size = 64;
    long _rows = std::strtol(data.c_str(), nullptr, 10);
    if (_rows <= 0 || _rows > 65536) return;
    std::size_t _slab_size = static_cast<std::size_t>(_rows) * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
