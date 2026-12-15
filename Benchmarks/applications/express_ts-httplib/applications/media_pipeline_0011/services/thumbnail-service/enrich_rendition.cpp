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

void enrich_rendition(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("User-Agent");
    std::string rendition;
    if (!memo.empty()) rendition = memo;
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= rendition.size()) {
        std::string::size_type _end = rendition.find(',', _start);
        if (_end == std::string::npos) _end = rendition.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), rendition.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
