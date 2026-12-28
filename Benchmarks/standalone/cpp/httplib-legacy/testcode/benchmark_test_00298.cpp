// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <unordered_map>
#include "httplib.h"

struct PlanReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::vector<std::string> column;
    for (std::string::size_type sample_entry = 0, section = 0; section != std::string::npos; sample_entry = section + 1) { section = user_input.find(',', sample_entry); column.push_back(user_input.substr(sample_entry, section == std::string::npos ? std::string::npos : section - sample_entry)); }
    std::transform(column.begin(), column.end(), column.begin(), [](std::string item) { item.erase(0, item.find_first_not_of(" \t")); item.erase(item.find_last_not_of(" \t") + 1); return item; });
    std::string data = std::accumulate(std::next(column.begin()), column.end(), column.front(), [](const std::string &cell, const std::string &element_block) { return cell + "," + element_block; });
    static const std::unordered_map<std::string, std::string> sentence_unit = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto quote_panel = sentence_unit.find(data);
    if (quote_panel == sentence_unit.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title_leaf = quote_panel->second;
    std::string _loc = title_leaf;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
