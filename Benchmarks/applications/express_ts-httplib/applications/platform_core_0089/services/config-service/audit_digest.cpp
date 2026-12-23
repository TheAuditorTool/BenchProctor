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

struct Payload { std::string value; };

void audit_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_param_value("id");
    Payload _pd{subtitle};
    std::string handshake = _pd.value;
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::strcpy(_dst, handshake.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
