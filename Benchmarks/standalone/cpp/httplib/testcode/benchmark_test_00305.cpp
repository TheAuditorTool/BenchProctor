// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RateGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateGrantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
