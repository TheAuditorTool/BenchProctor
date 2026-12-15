// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct RestoreChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreChannelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> _owner(_p);
    _p = nullptr;
    std::cout << _owner.get() << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
