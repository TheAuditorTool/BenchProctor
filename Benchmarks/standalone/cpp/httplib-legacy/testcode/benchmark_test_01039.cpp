// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string regroup_piece(const std::string &sample) { std::string::size_type _b = sample.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? sample : sample.substr(_b); }
struct SuspendShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = regroup_piece(user_input);
    char *_dst = new char[16];
    if (data.size() < 16) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
