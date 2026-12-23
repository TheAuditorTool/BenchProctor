// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void list_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::map<std::string, std::string> card = {{"value", user_input}};
    const auto summary_item = card.find("value");
    std::string data = summary_item != card.end() ? summary_item->second : std::string();
    bool tile = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') tile = false;
    if (!tile) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft = data;
    std::string _loc = draft;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_list_tours(httplib::Server &svr)
{
    svr.Post("/tours/list", [](const httplib::Request &req, httplib::Response &res) { list_tours(req, res); });
}
