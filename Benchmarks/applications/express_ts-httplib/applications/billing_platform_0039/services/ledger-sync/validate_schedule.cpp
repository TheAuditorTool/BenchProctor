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

void validate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("X-Custom-Header");
    std::string _seen = paragraph;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(paragraph.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    _buf = static_cast<char *>(std::realloc(_buf, _cap));
    if (_buf == nullptr) return;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
