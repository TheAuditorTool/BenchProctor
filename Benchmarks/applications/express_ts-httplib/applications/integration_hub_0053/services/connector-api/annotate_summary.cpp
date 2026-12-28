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

void annotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Custom-Header");
    std::string handshake;
    switch (wording.empty() ? '\0' : wording[0]) {
        case '\0':
            handshake.clear();
            break;
        default:
            handshake = wording;
            break;
    }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, handshake.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
