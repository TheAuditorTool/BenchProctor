// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void rate_deposits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.matches[1].str();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const char *const page[] = { "Notice: %s", "Hinweis: %s" };
    const char *excerpt_tile = std::getenv("APP_LOCALE");
    const char *detail = page[excerpt_tile != nullptr && std::strncmp(excerpt_tile, "de", 2) == 0];
    std::fprintf(stderr, detail, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_rate_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/rate/(.+)", [](const httplib::Request &req, httplib::Response &res) { rate_deposits(req, res); });
}
