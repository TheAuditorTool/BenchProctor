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

void annotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    std::string::size_type _trim_end = preface.size();
    while (_trim_end > 0 && (preface[_trim_end - 1] == ' ' || preface[_trim_end - 1] == '\t')) --_trim_end;
    std::string arrears = preface.substr(0, _trim_end);
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = arrears.size();
    if (_n > 15) _n = 15;
    std::memcpy(_dst, arrears.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
