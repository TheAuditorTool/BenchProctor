// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct TallySegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallySegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "view: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_param_value("id");
    auto outline = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = outline(user_input);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}
