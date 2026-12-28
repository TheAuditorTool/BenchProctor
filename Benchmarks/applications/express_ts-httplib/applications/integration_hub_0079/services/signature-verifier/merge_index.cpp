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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void merge_index(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string handshake = cpp_own(preface);
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[handshake.size() + 1];
    std::strcpy(_p, handshake.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
