// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    std::string memo;
    try { memo = citation.substr(citation.find_first_not_of(" \t")); } catch (const std::out_of_range &) { memo.clear(); }
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= memo.size()) {
        std::string::size_type _end = memo.find(',', _start);
        if (_end == std::string::npos) _end = memo.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, memo.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        do {
            if (_item[0] == '\0') break;
            std::cout << _item << std::endl;
        } while (0);
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
