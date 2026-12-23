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

void enrich_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = paragraph.size();
    while (_trim_end > 0 && (paragraph[_trim_end - 1] == ' ' || paragraph[_trim_end - 1] == '\t')) --_trim_end;
    std::string tagline = paragraph.substr(0, _trim_end);
    std::string _seen = tagline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[tagline.size() + 1];
    std::strcpy(_p, tagline.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
