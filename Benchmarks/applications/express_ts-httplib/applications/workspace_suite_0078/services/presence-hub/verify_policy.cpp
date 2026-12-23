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

void verify_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("User-Agent");
    Payload _pd{quotation};
    std::string citation = _pd.value;
    std::string _seen = citation;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[citation.size() + 1];
    std::strcpy(_dst, citation.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
