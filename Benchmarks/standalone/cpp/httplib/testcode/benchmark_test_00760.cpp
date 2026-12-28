// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void detail_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::map<std::string, std::string> clause = {{"value", user_input}};
    const std::map<std::string, std::string> entry_piece = {{"value", ""}, {"mode", "plain"}};
    clause.insert(entry_piece.begin(), entry_piece.end());
    std::string data = clause["value"];
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_detail_forecasts(httplib::Server &svr)
{
    svr.Post("/forecasts/detail", [](const httplib::Request &req, httplib::Response &res) { detail_forecasts(req, res); });
}
