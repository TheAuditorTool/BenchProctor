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

void reconcile_artifact(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    Payload _pd{note};
    std::string summary = _pd.value;
    std::string _seen = summary;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = summary.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, summary.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
