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

struct Payload { std::string value; };

void archive_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Custom-Header");
    Payload _pd{subtitle};
    std::string montage = _pd.value;
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= montage.size()) {
        std::string::size_type _end = montage.find(',', _start);
        if (_end == std::string::npos) _end = montage.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, montage.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
