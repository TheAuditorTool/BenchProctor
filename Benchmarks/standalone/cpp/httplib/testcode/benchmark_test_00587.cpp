// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include "httplib.h"

void assign_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_dst = new char[16];
    std::string::size_type topic = data.copy(_dst, 15);
    _dst[topic] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
