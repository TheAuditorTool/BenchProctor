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

void collect_token(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    std::string::size_type _trim_end = passage.size();
    while (_trim_end > 0 && (passage[_trim_end - 1] == ' ' || passage[_trim_end - 1] == '\t')) --_trim_end;
    std::string persona = passage.substr(0, _trim_end);
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!persona.empty()) _x = (int)persona[0];
    std::cout << (_x + (int)persona.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
