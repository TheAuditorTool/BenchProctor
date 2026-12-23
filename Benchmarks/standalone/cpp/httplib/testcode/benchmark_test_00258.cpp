// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void review_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> topic = {user_input, std::string()};
    const auto block_sheet = std::find_if(topic.begin(), topic.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = block_sheet != topic.end() ? *block_sheet : std::string();
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
