// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("User-Agent");
    std::string _seen = remark;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (remark.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", remark.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
