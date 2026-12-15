// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void verify_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("id");
    Payload _pd{wording};
    std::string handshake = _pd.value;
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[handshake.size() + 1];
    std::strcpy(_dst, handshake.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
