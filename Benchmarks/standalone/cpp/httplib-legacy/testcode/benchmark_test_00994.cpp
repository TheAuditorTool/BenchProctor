// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct LockFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", user_input.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
