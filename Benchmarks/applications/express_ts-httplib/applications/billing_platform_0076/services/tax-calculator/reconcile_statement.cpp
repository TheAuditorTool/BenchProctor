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

void reconcile_statement(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string arrears;
    if (!headline.empty()) arrears = headline;
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= arrears.size()) {
        std::string::size_type _end = arrears.find(',', _start);
        if (_end == std::string::npos) _end = arrears.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), arrears.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
