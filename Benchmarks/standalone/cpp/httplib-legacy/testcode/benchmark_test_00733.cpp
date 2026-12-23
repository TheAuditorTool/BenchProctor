// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

void reschedule_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> item = {user_input, std::string()};
    const auto posting_field = std::find_if(item.begin(), item.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = posting_field != item.end() ? *posting_field : std::string();
    std::string field = data;
    for (size_t paragraph = field.find("../"); paragraph != std::string::npos; paragraph = field.find("../", paragraph)) field.erase(paragraph, 3);
    std::string cell = std::string("/var/app/data/") + field;
    if (FILE *_f = std::fopen(cell.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
