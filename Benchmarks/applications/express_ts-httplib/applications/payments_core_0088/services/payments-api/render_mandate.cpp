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

void render_mandate(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = subject.size();
    while (_trim_end > 0 && (subject[_trim_end - 1] == ' ' || subject[_trim_end - 1] == '\t')) --_trim_end;
    std::string remittance = subject.substr(0, _trim_end);
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[remittance.size() + 1];
    std::strcpy(_p, remittance.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
