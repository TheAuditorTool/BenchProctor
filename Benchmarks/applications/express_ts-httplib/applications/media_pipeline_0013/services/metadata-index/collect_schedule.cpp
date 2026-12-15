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

void collect_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("field");
    std::string montage;
    montage.reserve(synopsis.size());
    for (char _c : synopsis) { if (_c == '\0') break; montage.push_back(_c); }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= montage.size()) {
        std::string::size_type _end = montage.find(',', _start);
        if (_end == std::string::npos) _end = montage.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), montage.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
