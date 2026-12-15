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

void annotate_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    std::string dunning;
    for (std::string::size_type _i = 0; _i < citation.size(); ++_i) {
        if (citation[_i] == '%' && _i + 2 < citation.size()) {
            dunning.push_back((char)std::strtol(citation.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { dunning.push_back(citation[_i]); }
    }
    std::string _seen = dunning;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[dunning.size() + 1];
    std::strcpy(_p, dunning.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
