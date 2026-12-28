// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_screening(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string::size_type _trim_end = remark.size();
    while (_trim_end > 0 && (remark[_trim_end - 1] == ' ' || remark[_trim_end - 1] == '\t')) --_trim_end;
    std::string grievance = remark.substr(0, _trim_end);
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (grievance.size() < 32 - 5) std::sprintf(_dst, "user=%s", grievance.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
