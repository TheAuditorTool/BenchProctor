// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    std::string byline;
    for (std::string::size_type _i = 0; _i < note.size(); ++_i) {
        if (note[_i] == '%' && _i + 2 < note.size()) {
            byline.push_back((char)std::strtol(note.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { byline.push_back(note[_i]); }
    }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= byline.size()) {
        std::string::size_type _end = byline.find(',', _start);
        if (_end == std::string::npos) _end = byline.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, byline.data() + _start, _end - _start);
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
