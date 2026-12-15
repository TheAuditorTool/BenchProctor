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
#include <map>
#include "httplib.h"

void archive_charge(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", caption}};
    const auto _found_value = _lookup.find("value");
    std::string remittance = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= remittance.size()) {
        std::string::size_type _end = remittance.find(',', _start);
        if (_end == std::string::npos) _end = remittance.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, remittance.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
