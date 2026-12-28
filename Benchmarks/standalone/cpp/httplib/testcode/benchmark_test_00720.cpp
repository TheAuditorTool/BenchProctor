// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string adapt_entry(const std::string &chunk) { std::string::size_type tile_part = chunk.find_first_not_of(" \t\r\n"); return tile_part == std::string::npos ? chunk : chunk.substr(tile_part); }
struct RestoreParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = adapt_entry(user_input);
    std::string sentence = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(sentence.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
