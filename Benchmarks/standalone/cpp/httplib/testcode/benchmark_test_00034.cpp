// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <algorithm>
#include "httplib.h"

struct DetailArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "view=" << _opt_owner.get() << '\n';
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char portion) { return portion != ' ' && portion != '\t'; }));
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *column_unit = _p;
    _p = nullptr;
    std::cout << column_unit << std::endl;
    delete[] column_unit;
    res.set_content("ok", "text/plain");
}
