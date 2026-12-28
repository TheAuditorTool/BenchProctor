// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void show_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string::size_type part_stack = user_input.size();
    while (part_stack > 0 && (user_input[part_stack - 1] == ' ' || user_input[part_stack - 1] == '\t')) --part_stack;
    std::string data = user_input.substr(0, part_stack);
    bool item_entry = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') item_entry = false;
    if (!item_entry) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string snapshot_column = data;
    res.set_redirect(snapshot_column, 302);
}

void register_show_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/show", [](const httplib::Request &req, httplib::Response &res) { show_bookings(req, res); });
}
