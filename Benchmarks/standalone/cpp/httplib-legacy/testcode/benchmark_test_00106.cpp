// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void reassign_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> piece = {user_input, std::string()};
    const auto passage_page = std::find_if(piece.begin(), piece.end(), [](const std::string &column) { return !column.empty(); });
    std::string data = passage_page != piece.end() ? *passage_page : std::string();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
