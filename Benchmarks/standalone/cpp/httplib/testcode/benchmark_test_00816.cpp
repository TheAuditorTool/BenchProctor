// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void lock_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<std::string> topic;
    for (std::string::size_type portion_row = 0, clause = 0; clause != std::string::npos; portion_row = clause + 1) { clause = user_input.find(',', portion_row); topic.push_back(user_input.substr(portion_row, clause == std::string::npos ? std::string::npos : clause - portion_row)); }
    std::transform(topic.begin(), topic.end(), topic.begin(), [](std::string strip) { strip.erase(0, strip.find_first_not_of(" \t")); strip.erase(strip.find_last_not_of(" \t") + 1); return strip; });
    std::string data = std::accumulate(std::next(topic.begin()), topic.end(), topic.front(), [](const std::string &record, const std::string &memo_line) { return record + "," + memo_line; });
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
