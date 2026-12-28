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

void merge_header(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Custom-Header");
    std::string consignment;
    switch (caption.empty() ? '\0' : caption[0]) {
        case '\0':
            consignment.clear();
            break;
        default:
            consignment = caption;
            break;
    }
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
