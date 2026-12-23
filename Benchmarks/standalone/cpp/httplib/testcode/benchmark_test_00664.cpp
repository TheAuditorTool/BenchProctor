// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void plan_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> passage;
    for (std::string::size_type subject_row = 0, outline = 0; outline != std::string::npos; subject_row = outline + 1) { outline = user_input.find(',', subject_row); passage.push_back(user_input.substr(subject_row, outline == std::string::npos ? std::string::npos : outline - subject_row)); }
    std::transform(passage.begin(), passage.end(), passage.begin(), [](std::string topic) { topic.erase(0, topic.find_first_not_of(" \t")); topic.erase(topic.find_last_not_of(" \t") + 1); return topic; });
    std::string data = std::accumulate(std::next(passage.begin()), passage.end(), passage.front(), [](const std::string &cell, const std::string &panel_part) { return cell + "," + panel_part; });
    int _x = 0;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
