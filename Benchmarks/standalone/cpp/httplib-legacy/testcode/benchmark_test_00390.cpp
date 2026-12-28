// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string present_page(const std::string &memo) { std::string::size_type tile_batch = memo.find_first_not_of(" \t\r\n"); return tile_batch == std::string::npos ? memo : memo.substr(tile_batch); }

void batch_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = present_page(user_input);
    struct { int id; int flags; } _rec;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
