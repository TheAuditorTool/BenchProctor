// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void review_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type item_group = user_input.size();
    while (item_group > 0 && (user_input[item_group - 1] == ' ' || user_input[item_group - 1] == '\t')) --item_group;
    std::string data = user_input.substr(0, item_group);
    std::string text_extent = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", text_extent.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_review_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/review", [](const httplib::Request &req, httplib::Response &res) { review_shipments(req, res); });
}
