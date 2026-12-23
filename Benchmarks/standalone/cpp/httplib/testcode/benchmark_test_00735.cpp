// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct DetailClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string::size_type _start = 0;
    while (_start <= user_input.size()) {
        std::string::size_type _end = user_input.find(',', _start);
        if (_end == std::string::npos) _end = user_input.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), user_input.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}
