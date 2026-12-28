// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PinEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinEnrollmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
