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

void collect_membership(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = note.size();
    while (_trim_end > 0 && (note[_trim_end - 1] == ' ' || note[_trim_end - 1] == '\t')) --_trim_end;
    std::string summary = note.substr(0, _trim_end);
    std::string _seen = summary;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= summary.size()) {
        std::string::size_type _end = summary.find(',', _start);
        if (_end == std::string::npos) _end = summary.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, summary.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
