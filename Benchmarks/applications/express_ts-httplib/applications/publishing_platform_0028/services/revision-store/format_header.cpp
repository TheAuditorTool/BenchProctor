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

void format_header(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    std::string byline = phrase;
    byline.erase(byline.begin(), std::find_if(byline.begin(), byline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[byline.size() + 1];
    std::strcpy(_parts[0], byline.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
    res.set_content("ok", "text/plain");
}
