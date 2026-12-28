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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void render_promotion(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("User-Agent");
    std::string voucher = cpp_own(wording);
    std::string _seen = voucher;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(voucher.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    std::vector<char> _buf(16);
    std::strcpy(_buf.data(), "record");
    try { _buf.resize(_cap); } catch (const std::bad_alloc &) { return; }
    std::cout << _buf.data() << " " << _cap << std::endl;
    res.set_content("ok", "text/plain");
}
