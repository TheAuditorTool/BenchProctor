// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct ActivateDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
