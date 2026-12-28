// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    std::string::size_type _trim_end = citation.size();
    while (_trim_end > 0 && (citation[_trim_end - 1] == ' ' || citation[_trim_end - 1] == '\t')) --_trim_end;
    std::string memo = citation.substr(0, _trim_end);
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", memo.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
