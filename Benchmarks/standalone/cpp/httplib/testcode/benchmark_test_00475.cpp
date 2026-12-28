// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct ReassignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "sort order=" << _opt_text << '\n';
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    char _dst[16];
    std::string::size_type card = data.copy(_dst, sizeof(_dst) - 1);
    _dst[card] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
