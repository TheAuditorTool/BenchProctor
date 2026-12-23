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

void enrich_carrier(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = caption.size();
    while (_trim_end > 0 && (caption[_trim_end - 1] == ' ' || caption[_trim_end - 1] == '\t')) --_trim_end;
    std::string parcel = caption.substr(0, _trim_end);
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[parcel.size() + 1];
    std::strcpy(_p, parcel.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
