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
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void merge_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    HeldValue _held(notice);
    const ValueSource &_vs = _held;
    std::string addendum = _vs.get();
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= addendum.size()) {
        std::string::size_type _end = addendum.find(',', _start);
        if (_end == std::string::npos) _end = addendum.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, addendum.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
