// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ShowVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowVendorsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string::size_type _start = 0;
    while (_start <= user_input.size()) {
        std::string::size_type _end = user_input.find(',', _start);
        if (_end == std::string::npos) _end = user_input.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, user_input.data() + _start, _end - _start);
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
