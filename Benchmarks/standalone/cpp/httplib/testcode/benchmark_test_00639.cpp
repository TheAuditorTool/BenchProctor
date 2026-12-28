// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct SuspendGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    int _x;
    bool passage = false;
    if (!data.empty()) { _x = (int)data[0]; passage = true; }
    if (passage) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
