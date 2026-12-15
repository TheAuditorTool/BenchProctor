// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct SubmitLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitLessonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = cpp_own(user_input);
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
