// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_config(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = summary.size();
    while (_trim_end > 0 && (summary[_trim_end - 1] == ' ' || summary[_trim_end - 1] == '\t')) --_trim_end;
    std::string addendum = summary.substr(0, _trim_end);
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(addendum.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, addendum.c_str(), addendum.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
    res.set_content("ok", "text/plain");
}
