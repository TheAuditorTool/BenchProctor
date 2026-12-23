// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("X-Custom-Header");
    std::string transcript;
    try { transcript = quotation.substr(quotation.find_first_not_of(" \t")); } catch (const std::out_of_range &) { transcript.clear(); }
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strncpy(_dst, transcript.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
