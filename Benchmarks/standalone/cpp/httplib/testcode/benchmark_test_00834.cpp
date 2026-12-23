// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void publish_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::vector<std::string> fragment;
    for (std::string::size_type block_sheet = 0, memo = 0; memo != std::string::npos; block_sheet = memo + 1) { memo = user_input.find(',', block_sheet); fragment.push_back(user_input.substr(block_sheet, memo == std::string::npos ? std::string::npos : memo - block_sheet)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string phrase) { phrase.erase(0, phrase.find_first_not_of(" \t")); phrase.erase(phrase.find_last_not_of(" \t") + 1); return phrase; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &outline, const std::string &fragment_column) { return outline + "," + fragment_column; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_publish_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/publish", [](const httplib::Request &req, httplib::Response &res) { publish_reservations(req, res); });
}
