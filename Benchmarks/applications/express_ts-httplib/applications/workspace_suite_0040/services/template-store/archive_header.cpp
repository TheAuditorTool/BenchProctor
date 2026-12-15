// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void archive_header(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("User-Agent");
    std::string note;
    note.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; note.push_back(_c); }
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[note.size() + 1]);
    std::strcpy(_p.get(), note.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
