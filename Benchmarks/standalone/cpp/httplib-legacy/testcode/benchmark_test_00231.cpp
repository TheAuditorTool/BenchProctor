// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void duplicate_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.body;
    const std::string::size_type element = 1048576;
    auto panel_unit = [element](const std::string &content) { return content.size() > element ? content.substr(0, element) : content; };
    std::string data = panel_unit(user_input);
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_duplicate_credits(httplib::Server &svr)
{
    svr.Post("/credits/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_credits(req, res); });
}
