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

void prune_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("id");
    std::string handshake;
    if (!summary.empty()) handshake = summary;
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strcpy(_dst, handshake.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
