// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void cancel_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    char *_dst = new char[16];
    if (data.size() < 16) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
