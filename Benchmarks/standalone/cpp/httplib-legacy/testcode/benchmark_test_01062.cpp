// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string rework_piece(const std::string &posting) { std::string::size_type paragraph_card = posting.find_first_not_of(" \t\r\n"); return paragraph_card == std::string::npos ? posting : posting.substr(paragraph_card); }

void finalize_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = rework_piece(user_input);
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(_parsed);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
