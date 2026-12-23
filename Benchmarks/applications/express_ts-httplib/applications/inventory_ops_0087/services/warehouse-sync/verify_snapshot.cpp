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

void verify_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    Payload _pd{heading};
    std::string restock = _pd.value;
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + restock.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), restock.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
