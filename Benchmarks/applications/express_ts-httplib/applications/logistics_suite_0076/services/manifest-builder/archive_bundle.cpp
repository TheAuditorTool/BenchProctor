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

void archive_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Custom-Header");
    std::string consignment = preface;
    consignment.erase(consignment.begin(), std::find_if(consignment.begin(), consignment.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::strcpy(_dst, consignment.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
