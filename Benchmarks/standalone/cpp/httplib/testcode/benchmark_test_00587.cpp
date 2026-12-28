// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void tally_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> fragment;
    for (std::string::size_type portion_line = 0, part = 0; part != std::string::npos; portion_line = part + 1) { part = user_input.find(',', portion_line); fragment.push_back(user_input.substr(portion_line, part == std::string::npos ? std::string::npos : part - portion_line)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &row_entry, const std::string &extent_panel) { return row_entry + "," + extent_panel; });
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
