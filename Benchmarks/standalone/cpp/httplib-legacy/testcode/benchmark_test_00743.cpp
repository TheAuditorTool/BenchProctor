// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct BookletRow { std::string sentence; };
struct ReconcileContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    BookletRow tile_sheet{user_input};
    std::string data = tile_sheet.sentence;
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
