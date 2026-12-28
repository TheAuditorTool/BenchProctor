// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void collect_document(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", synopsis}};
    const auto _found_value = _lookup.find("value");
    std::string footnote = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = footnote;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= footnote.size()) {
        std::string::size_type _end = footnote.find(',', _start);
        if (_end == std::string::npos) _end = footnote.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, footnote.data() + _start, _end - _start);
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
