// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void publish_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> field;
    for (std::string::size_type portion_stack = 0, paragraph = 0; paragraph != std::string::npos; portion_stack = paragraph + 1) { paragraph = user_input.find(',', portion_stack); field.push_back(user_input.substr(portion_stack, paragraph == std::string::npos ? std::string::npos : paragraph - portion_stack)); }
    std::transform(field.begin(), field.end(), field.begin(), [](std::string cell) { cell.erase(0, cell.find_first_not_of(" \t")); cell.erase(cell.find_last_not_of(" \t") + 1); return cell; });
    std::string data = std::accumulate(std::next(field.begin()), field.end(), field.front(), [](const std::string &subject, const std::string &topic_line) { return subject + "," + topic_line; });
    std::string column = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", column.c_str());
    res.set_content("ok", "text/plain");
}
