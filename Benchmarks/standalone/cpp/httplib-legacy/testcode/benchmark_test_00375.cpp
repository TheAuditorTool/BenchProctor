// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void assign_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string::size_type sheet = 1048576;
    auto caption_item = [sheet](const std::string &listing_row) { return listing_row.size() > sheet ? listing_row.substr(0, sheet) : listing_row; };
    std::string data = caption_item(user_input);
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::string row_tile;
    row_tile.reserve(data.size() * 2);
    for (const char quote_group : data) { if (quote_group == '%') row_tile += '%'; row_tile += quote_group; }
    std::snprintf(_msg, sizeof(_msg), row_tile.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_assign_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/assign", [](const httplib::Request &req, httplib::Response &res) { assign_fulfillments(req, res); });
}
