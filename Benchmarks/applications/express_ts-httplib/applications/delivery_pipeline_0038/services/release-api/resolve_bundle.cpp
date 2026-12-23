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

void resolve_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("field");
    Payload _pd{heading};
    std::string transcript = _pd.value;
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[transcript.size() + 1];
    std::string::size_type _k = 0;
    for (; _k < transcript.size(); ++_k) _dst[_k] = transcript[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
