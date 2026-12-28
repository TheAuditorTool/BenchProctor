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
#include <map>
#include "httplib.h"

void load_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> _lookup = {{"value", preface}};
    const auto _found_value = _lookup.find("value");
    std::string byline = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= byline.size()) {
        std::string::size_type _end = byline.find(',', _start);
        if (_end == std::string::npos) _end = byline.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), byline.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
