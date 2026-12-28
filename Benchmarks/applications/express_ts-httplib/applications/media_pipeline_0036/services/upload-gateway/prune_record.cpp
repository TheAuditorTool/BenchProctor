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

void prune_record(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    std::string montage;
    switch (paragraph.empty() ? '\0' : paragraph[0]) {
        case '\0':
            montage.clear();
            break;
        default:
            montage = paragraph;
            break;
    }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[montage.size() + 1];
    std::strcpy(_parts[0], montage.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
