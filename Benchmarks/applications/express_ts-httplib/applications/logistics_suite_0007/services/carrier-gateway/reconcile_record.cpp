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

void reconcile_record(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Custom-Header");
    std::string consignment;
    consignment.reserve(footnote.size());
    for (char _c : footnote) { if (_c == '\0') break; consignment.push_back(_c); }
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= consignment.size()) {
        std::string::size_type _end = consignment.find(',', _start);
        if (_end == std::string::npos) _end = consignment.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, consignment.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
