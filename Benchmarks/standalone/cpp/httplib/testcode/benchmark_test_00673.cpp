// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct BatchLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchLoansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> tile = {user_input, std::string()};
    const auto notice_piece = std::find_if(tile.begin(), tile.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = notice_piece != tile.end() ? *notice_piece : std::string();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
