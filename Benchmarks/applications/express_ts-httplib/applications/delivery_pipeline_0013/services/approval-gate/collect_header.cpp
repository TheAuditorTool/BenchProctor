// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_header(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = caption.size();
    while (_trim_end > 0 && (caption[_trim_end - 1] == ' ' || caption[_trim_end - 1] == '\t')) --_trim_end;
    std::string subject = caption.substr(0, _trim_end);
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const int _need = std::snprintf(nullptr, 0, "user=%s", subject.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", subject.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
