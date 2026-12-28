// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void rate_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type cell = 1048576;
    auto segment_record = [cell](const std::string &chunk) { return chunk.size() > cell ? chunk.substr(0, cell) : chunk; };
    std::string data = segment_record(user_input);
    const long slot = std::strtol(data.c_str(), nullptr, 10);
    if (slot < std::numeric_limits<int>::min() || slot > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(slot);
    int _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}
