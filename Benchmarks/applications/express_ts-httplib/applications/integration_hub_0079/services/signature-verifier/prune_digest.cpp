// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Custom-Header");
    std::string handshake;
    handshake.reserve(preface.size());
    for (char _c : preface) { if (_c == '\0') break; handshake.push_back(_c); }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = handshake.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, handshake.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
