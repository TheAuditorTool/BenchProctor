// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void split_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string clause = data;
    for (size_t block_field = clause.find("../"); block_field != std::string::npos; block_field = clause.find("../", block_field)) clause.erase(block_field, 3);
    std::string note = std::string("/var/app/data/") + clause;
    if (FILE *summary = std::fopen(note.c_str(), "w")) std::fclose(summary);
    res.set_content("ok", "text/plain");
}

void register_split_carts(httplib::Server &svr)
{
    svr.Post("/carts/split", [](const httplib::Request &req, httplib::Response &res) { split_carts(req, res); });
}
