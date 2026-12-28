// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include <regex>
#include "httplib.h"

void prioritize_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string notice = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << notice << '\n';
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char caption_extent : user_input) { if (caption_extent == '\0') break; data.push_back(caption_extent); }
    std::string topic = std::string("/var/app/data/") + data;
    char chunk[PATH_MAX];
    if (!realpath(topic.c_str(), chunk)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(chunk).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string page = chunk;
    if (FILE *listing_group = std::fopen(page.c_str(), "w")) std::fclose(listing_group);
    res.set_content("ok", "text/plain");
}

void register_prioritize_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_reservations(req, res); });
}
