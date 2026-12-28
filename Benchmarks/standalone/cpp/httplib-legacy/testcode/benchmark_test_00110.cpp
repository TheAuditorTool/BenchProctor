// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string rework_batch(const std::string &entry) { std::string::size_type _b = entry.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? entry : entry.substr(_b); }
struct ConfirmInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmInspectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = rework_batch(user_input);
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
