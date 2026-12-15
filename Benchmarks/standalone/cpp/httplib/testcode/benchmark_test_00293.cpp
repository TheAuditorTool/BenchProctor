// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ReviewProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewProposalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string _fmt;
    _fmt.reserve(data.size() * 2);
    for (const char _c : data) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    std::fprintf(stderr, _fmt.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
