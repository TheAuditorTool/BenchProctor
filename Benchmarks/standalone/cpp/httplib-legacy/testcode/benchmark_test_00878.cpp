// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void rate_categories(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_param_value("id");
    std::fprintf(stderr, user_input.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_rate_categories(httplib::Server &svr)
{
    svr.Post("/categories/rate", [](const httplib::Request &req, httplib::Response &res) { rate_categories(req, res); });
}
