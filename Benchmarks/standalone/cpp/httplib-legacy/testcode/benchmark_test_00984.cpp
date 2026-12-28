// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void assign_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type tile = user_input.size();
    while (tile > 0 && (user_input[tile - 1] == ' ' || user_input[tile - 1] == '\t')) --tile;
    std::string data = user_input.substr(0, tile);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
