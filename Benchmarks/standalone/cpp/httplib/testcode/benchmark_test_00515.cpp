// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct LogbookStrip { std::string snapshot; };
struct EstimateSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateSurveysHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    LogbookStrip memo_group{user_input};
    std::string data = memo_group.snapshot;
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format: " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *outline = _p;
    _p = nullptr;
    std::cout << outline << std::endl;
    delete[] outline;
    res.set_content("ok", "text/plain");
}
