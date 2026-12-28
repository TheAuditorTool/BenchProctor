// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void create_loans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing locale " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> extent;
    for (std::string::size_type memo_column = 0, quote = 0; quote != std::string::npos; memo_column = quote + 1) { quote = user_input.find(',', memo_column); extent.push_back(user_input.substr(memo_column, quote == std::string::npos ? std::string::npos : quote - memo_column)); }
    std::transform(extent.begin(), extent.end(), extent.begin(), [](std::string topic) { topic.erase(0, topic.find_first_not_of(" \t")); topic.erase(topic.find_last_not_of(" \t") + 1); return topic; });
    std::string data = std::accumulate(std::next(extent.begin()), extent.end(), extent.front(), [](const std::string &fragment_field, const std::string &item_group) { return fragment_field + "," + item_group; });
    char _dst[16];
    if (data.size() < sizeof(_dst)) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
