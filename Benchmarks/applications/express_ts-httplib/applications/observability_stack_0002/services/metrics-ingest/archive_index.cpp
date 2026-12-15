// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_index(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string cohort;
    for (std::string::size_type _i = 0; _i < headline.size(); ++_i) {
        if (headline[_i] == '%' && _i + 2 < headline.size()) {
            cohort.push_back((char)std::strtol(headline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { cohort.push_back(headline[_i]); }
    }
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= cohort.size()) {
        std::string::size_type _end = cohort.find(',', _start);
        if (_end == std::string::npos) _end = cohort.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, cohort.data() + _start, _end - _start);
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
