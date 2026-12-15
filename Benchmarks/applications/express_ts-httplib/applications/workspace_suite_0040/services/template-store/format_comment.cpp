// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

void format_comment(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("User-Agent");
    std::string note;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            note.clear();
            break;
        default:
            note = snippet;
            break;
    }
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec;
    std::memset(&_rec, 0, sizeof(_rec));
    const long _parsed = std::strtol(note.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!note.empty()) _rec.flags = note.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
