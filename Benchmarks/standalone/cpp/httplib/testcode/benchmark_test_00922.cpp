// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct Payload { std::string value; };

void cancel_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    Payload _pd{user_input};
    std::string data = _pd.value;
    const size_t _rec_size = 64;
    long _count = std::strtol(data.c_str(), nullptr, 10);
    if (_count <= 0 || _count > 65536) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t _bytes = (size_t)_count * _rec_size;
    char *_recs = new (std::nothrow) char[_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
