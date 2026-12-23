// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RosterPanel { std::string detail; };

void summarize_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RosterPanel piece_part{user_input};
    std::string data = piece_part.detail;
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *excerpt = _p;
    _p = nullptr;
    char _first = excerpt[0];
    delete[] excerpt;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
