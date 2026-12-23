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

void verify_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    std::string wording;
    switch (blurb.empty() ? '\0' : blurb[0]) {
        case '\0':
            wording.clear();
            break;
        default:
            wording = blurb;
            break;
    }
    std::string _seen = wording;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[wording.size() + 1];
    std::strcpy(_parts[0], wording.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
