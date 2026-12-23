// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <unordered_map>
#include "httplib.h"

void reschedule_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::vector<std::string> card;
    for (std::string::size_type cell_lot = 0, entry = 0; entry != std::string::npos; cell_lot = entry + 1) { entry = user_input.find(',', cell_lot); card.push_back(user_input.substr(cell_lot, entry == std::string::npos ? std::string::npos : entry - cell_lot)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string tile) { tile.erase(0, tile.find_first_not_of(" \t")); tile.erase(tile.find_last_not_of(" \t") + 1); return tile; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &fragment, const std::string &segment_unit) { return fragment + "," + segment_unit; });
    static const std::unordered_map<std::string, std::string> memo = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto draft = memo.find(data);
    if (draft == memo.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string block = draft->second;
    std::string _loc = block;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
