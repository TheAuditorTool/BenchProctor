// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string compose_batch(const std::string &chunk) { std::string::size_type column_sheet = chunk.find_first_not_of(" \t\r\n"); return column_sheet == std::string::npos ? chunk : chunk.substr(column_sheet); }

void rate_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = compose_batch(user_input);
    const int _row_size = 64;
    const long sentence = std::strtol(data.c_str(), nullptr, 10);
    if (sentence < std::numeric_limits<int>::min() || sentence > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(sentence);
    int _slab_size;
    if (__builtin_mul_overflow(_rows, _row_size, &_slab_size) || _slab_size <= 0) return;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
