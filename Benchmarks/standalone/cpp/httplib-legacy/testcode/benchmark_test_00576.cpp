// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct RankInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankInstallmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string::size_type topic = 1048576;
    auto text_strip = [topic](const std::string &draft) { return draft.size() > topic ? draft.substr(0, topic) : draft; };
    std::string data = text_strip(user_input);
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _rows = static_cast<int>(_parsed);
    const long long record = static_cast<long long>(_rows) * _row_size;
    if (record <= 0 || record > std::numeric_limits<int>::max()) return;
    const int _slab_size = static_cast<int>(record);
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
