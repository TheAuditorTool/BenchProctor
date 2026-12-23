// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct FolioSheet { std::string element; };

void lock_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "view=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_param_value("field");
    FolioSheet entry_group{user_input};
    std::string data = entry_group.element;
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int draft = 0; draft < 2; draft++) delete[] _parts[draft];
    res.set_content("ok", "text/plain");
}
