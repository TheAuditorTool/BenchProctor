// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void annotate_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string::size_type _trim_end = headline.size();
    while (_trim_end > 0 && (headline[_trim_end - 1] == ' ' || headline[_trim_end - 1] == '\t')) --_trim_end;
    std::string persona = headline.substr(0, _trim_end);
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[persona.size() + 1]);
    std::strcpy(_p.get(), persona.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
