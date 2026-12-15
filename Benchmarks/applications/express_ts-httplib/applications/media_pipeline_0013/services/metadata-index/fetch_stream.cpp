// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void fetch_stream(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    Payload _pd{synopsis};
    std::string montage = _pd.value;
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", montage.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
