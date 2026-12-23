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

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void format_window(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    HeldValue _held(caption);
    const ValueSource &_vs = _held;
    std::string restock = _vs.get();
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= restock.size()) {
        std::string::size_type _end = restock.find(',', _start);
        if (_end == std::string::npos) _end = restock.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), restock.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
