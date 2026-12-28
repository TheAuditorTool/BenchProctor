// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void audit_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    std::string grievance;
    switch (memo.empty() ? '\0' : memo[0]) {
        case '\0':
            grievance.clear();
            break;
        default:
            grievance = memo;
            break;
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= grievance.size()) {
        std::string::size_type _end = grievance.find(',', _start);
        if (_end == std::string::npos) _end = grievance.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), grievance.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
