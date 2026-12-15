// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct BatchBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchBatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string _fmt;
    _fmt.reserve(user_input.size() * 2);
    for (const char _c : user_input) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    std::fprintf(stderr, _fmt.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
