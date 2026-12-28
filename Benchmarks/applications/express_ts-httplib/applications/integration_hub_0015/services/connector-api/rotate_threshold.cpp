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

void rotate_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", note}};
    const auto _found_value = _lookup.find("value");
    std::string handshake = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= handshake.size()) {
        std::string::size_type _end = handshake.find(',', _start);
        if (_end == std::string::npos) _end = handshake.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), handshake.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
