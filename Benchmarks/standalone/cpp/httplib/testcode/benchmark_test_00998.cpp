// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ConfirmPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmPaymentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> card;
    for (std::string::size_type sentence_tile = 0, tile = 0; tile != std::string::npos; sentence_tile = tile + 1) { tile = user_input.find(',', sentence_tile); card.push_back(user_input.substr(sentence_tile, tile == std::string::npos ? std::string::npos : tile - sentence_tile)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string fragment) { fragment.erase(0, fragment.find_first_not_of(" \t")); fragment.erase(fragment.find_last_not_of(" \t") + 1); return fragment; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &column, const std::string &listing_panel) { return column + "," + listing_panel; });
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
