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

void enrich_subscription(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("id");
    std::string bulletin;
    try { bulletin = tagline.substr(tagline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { bulletin.clear(); }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= bulletin.size()) {
        std::string::size_type _end = bulletin.find(',', _start);
        if (_end == std::string::npos) _end = bulletin.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, bulletin.data() + _start, _end - _start);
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
