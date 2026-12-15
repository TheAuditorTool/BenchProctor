// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_header(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    std::string verdict;
    for (std::string::size_type _i = 0; _i < snippet.size(); ++_i) {
        if (snippet[_i] == '%' && _i + 2 < snippet.size()) {
            verdict.push_back((char)std::strtol(snippet.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { verdict.push_back(snippet[_i]); }
    }
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[verdict.size() + 1];
    std::strcpy(_p, verdict.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
