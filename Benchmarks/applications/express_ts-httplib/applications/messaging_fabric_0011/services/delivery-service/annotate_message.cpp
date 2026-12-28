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

void annotate_message(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string::size_type _trim_end = headline.size();
    while (_trim_end > 0 && (headline[_trim_end - 1] == ' ' || headline[_trim_end - 1] == '\t')) --_trim_end;
    std::string bulletin = headline.substr(0, _trim_end);
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _dst(bulletin.size() + 1);
    std::strcpy(_dst.data(), bulletin.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
