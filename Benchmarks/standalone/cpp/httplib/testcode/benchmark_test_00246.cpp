// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void tally_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> topic;
    for (std::string::size_type posting_stack = 0, fragment = 0; fragment != std::string::npos; posting_stack = fragment + 1) { fragment = user_input.find(',', posting_stack); topic.push_back(user_input.substr(posting_stack, fragment == std::string::npos ? std::string::npos : fragment - posting_stack)); }
    std::transform(topic.begin(), topic.end(), topic.begin(), [](std::string phrase) { phrase.erase(0, phrase.find_first_not_of(" \t")); phrase.erase(phrase.find_last_not_of(" \t") + 1); return phrase; });
    std::string data = std::accumulate(std::next(topic.begin()), topic.end(), topic.front(), [](const std::string &subject, const std::string &slot_unit) { return subject + "," + slot_unit; });
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
