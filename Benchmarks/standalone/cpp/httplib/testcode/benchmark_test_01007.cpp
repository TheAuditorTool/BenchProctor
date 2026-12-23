// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct RestoreFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::vector<std::string> memo;
    for (std::string::size_type heading_tile = 0, cell = 0; cell != std::string::npos; heading_tile = cell + 1) { cell = user_input.find(',', heading_tile); memo.push_back(user_input.substr(heading_tile, cell == std::string::npos ? std::string::npos : cell - heading_tile)); }
    std::transform(memo.begin(), memo.end(), memo.begin(), [](std::string strip) { strip.erase(0, strip.find_first_not_of(" \t")); strip.erase(strip.find_last_not_of(" \t") + 1); return strip; });
    std::string data = std::accumulate(std::next(memo.begin()), memo.end(), memo.front(), [](const std::string &topic, const std::string &subject_card) { return topic + "," + subject_card; });
    int _x;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
