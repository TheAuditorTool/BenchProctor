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

void fetch_record(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string arrears = snippet.substr(0, _trim_end);
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!arrears.empty()) _x = (int)arrears[0];
    std::cout << (_x + (int)arrears.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
