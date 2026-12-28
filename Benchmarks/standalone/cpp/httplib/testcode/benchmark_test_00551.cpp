// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct LogbookRow { std::string section; };
struct HoldWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    LogbookRow block_sheet{user_input};
    std::string data = block_sheet.section;
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format: " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
