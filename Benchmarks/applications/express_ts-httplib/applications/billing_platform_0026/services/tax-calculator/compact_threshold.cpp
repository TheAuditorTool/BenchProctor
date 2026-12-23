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

void compact_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = subtitle.size();
    while (_trim_end > 0 && (subtitle[_trim_end - 1] == ' ' || subtitle[_trim_end - 1] == '\t')) --_trim_end;
    std::string remittance = subtitle.substr(0, _trim_end);
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _dst(remittance.size() + 1);
    std::strcpy(_dst.data(), remittance.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
