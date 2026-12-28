// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_index(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    std::string dossier;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            dossier.clear();
            break;
        default:
            dossier = snippet;
            break;
    }
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", dossier.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
