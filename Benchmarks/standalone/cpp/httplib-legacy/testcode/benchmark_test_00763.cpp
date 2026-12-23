// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void close_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::vector<std::string> tile;
    for (std::string::size_type item_line = 0, fragment = 0; fragment != std::string::npos; item_line = fragment + 1) { fragment = user_input.find(',', item_line); tile.push_back(user_input.substr(item_line, fragment == std::string::npos ? std::string::npos : fragment - item_line)); }
    std::transform(tile.begin(), tile.end(), tile.begin(), [](std::string block) { block.erase(0, block.find_first_not_of(" \t")); block.erase(block.find_last_not_of(" \t") + 1); return block; });
    std::string data = std::accumulate(std::next(tile.begin()), tile.end(), tile.front(), [](const std::string &memo, const std::string &entry_lot) { return memo + "," + entry_lot; });
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card = data;
    std::string _loc = card;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_close_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/close", [](const httplib::Request &req, httplib::Response &res) { close_tickets(req, res); });
}
