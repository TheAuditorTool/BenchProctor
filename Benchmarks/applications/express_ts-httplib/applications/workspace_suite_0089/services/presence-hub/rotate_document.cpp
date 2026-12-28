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

void rotate_document(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("X-Custom-Header");
    std::string footnote;
    switch (synopsis.empty() ? '\0' : synopsis[0]) {
        case '\0':
            footnote.clear();
            break;
        default:
            footnote = synopsis;
            break;
    }
    std::string _seen = footnote;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, footnote.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
