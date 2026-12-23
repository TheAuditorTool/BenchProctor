// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_report(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    std::string grievance;
    try { grievance = subtitle.substr(subtitle.find_first_not_of(" \t")); } catch (const std::out_of_range &) { grievance.clear(); }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= grievance.size()) {
        std::string::size_type _end = grievance.find(',', _start);
        if (_end == std::string::npos) _end = grievance.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, grievance.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') { delete[] _item; continue; }
        std::cout << _item << std::endl;
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
