// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = preface.size();
    while (_trim_end > 0 && (preface[_trim_end - 1] == ' ' || preface[_trim_end - 1] == '\t')) --_trim_end;
    std::string ledger = preface.substr(0, _trim_end);
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!ledger.empty()) _x = (int)ledger[0];
    std::cout << (_x + (int)ledger.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
