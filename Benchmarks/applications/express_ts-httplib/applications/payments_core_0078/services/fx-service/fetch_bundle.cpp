// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("X-Custom-Header");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string remittance = _bounded(paragraph);
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(remittance.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::memcpy(_out, _part.data(), _part.size());
    std::cout << std::string(_out, _part.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
