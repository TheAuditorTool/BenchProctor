// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

void reopen_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> sentence = {{"value", user_input}};
    const std::map<std::string, std::string> outline_line = {{"value", ""}, {"mode", "plain"}};
    sentence.insert(outline_line.begin(), outline_line.end());
    std::string data = sentence["value"];
    std::string item_entry = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    if (FILE *_f = std::fopen(item_entry.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}

void register_reopen_shifts(httplib::Server &svr)
{
    svr.Post("/shifts/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_shifts(req, res); });
}
