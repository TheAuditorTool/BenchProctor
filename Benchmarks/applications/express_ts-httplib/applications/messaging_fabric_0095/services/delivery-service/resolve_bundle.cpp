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

void resolve_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    std::string bulletin;
    switch (synopsis.empty() ? '\0' : synopsis[0]) {
        case '\0':
            bulletin.clear();
            break;
        default:
            bulletin = synopsis;
            break;
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[bulletin.size() + 1];
    std::strcpy(_p, bulletin.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    delete[] _p;
    res.set_content("ok", "text/plain");
}
