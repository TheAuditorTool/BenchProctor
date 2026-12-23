// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void load_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("User-Agent");
    Payload _pd{paragraph};
    std::string backorder = _pd.value;
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (backorder.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", backorder.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
