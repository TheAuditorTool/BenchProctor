// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct NotifySegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifySegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const char *_found = std::strchr(user_input.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
