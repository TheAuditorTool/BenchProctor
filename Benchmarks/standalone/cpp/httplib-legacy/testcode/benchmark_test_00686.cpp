// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct BatchEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchEventsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::size_t _cap = std::strtoul(user_input.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *_grown = static_cast<char *>(std::realloc(_buf, _cap));
    if (_grown == nullptr) { std::free(_buf); return; }
    _buf = _grown;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
