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

void build_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = caption.size();
    while (_trim_end > 0 && (caption[_trim_end - 1] == ' ' || caption[_trim_end - 1] == '\t')) --_trim_end;
    std::string byline = caption.substr(0, _trim_end);
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = byline.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
