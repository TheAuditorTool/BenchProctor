// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string byline;
    switch (synopsis.empty() ? '\0' : synopsis[0]) {
        case '\0':
            byline.clear();
            break;
        default:
            byline = synopsis;
            break;
    }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = byline.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
