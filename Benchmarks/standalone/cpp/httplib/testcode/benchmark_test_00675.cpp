// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void split_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *portion = _p;
    _p = nullptr;
    char _first = portion[0];
    delete[] portion;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
