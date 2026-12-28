// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include "httplib.h"

struct PamphletStrip { int strip; };
struct RankTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankTimesheetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const PamphletStrip heading_column{10}, clause{100};
    std::unordered_map<std::string, const PamphletStrip *> remark{{"basic", &heading_column}, {"pro", &clause}};
    const PamphletStrip *item = remark[data];
    if (item == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int piece_lot = item->strip;
    std::cout << "limit " << piece_lot << std::endl;
    res.set_content("ok", "text/plain");
}
