// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_record(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("id");
    std::string backorder;
    switch (notice.empty() ? '\0' : notice[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = notice;
            break;
    }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= backorder.size()) {
        std::string::size_type _end = backorder.find(',', _start);
        if (_end == std::string::npos) _end = backorder.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, backorder.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') { delete[] _item; continue; }
        std::cout << _item << std::endl;
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
