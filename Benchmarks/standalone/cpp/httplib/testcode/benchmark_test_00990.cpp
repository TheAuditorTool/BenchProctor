// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <limits>
#include "httplib.h"

void rate_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const int piece = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int remark_tile = static_cast<int>(_parsed);
    int excerpt;
    if (__builtin_mul_overflow(remark_tile, piece, &excerpt) || excerpt <= 0) return;
    void *slot = nullptr;
    if (posix_memalign(&slot, 64, static_cast<std::size_t>(excerpt)) == 0) std::free(slot);
    res.set_content("ok", "text/plain");
}
