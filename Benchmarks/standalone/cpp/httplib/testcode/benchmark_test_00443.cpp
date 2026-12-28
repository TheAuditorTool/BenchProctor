// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct VolumeSlip { std::string section_leaf; };

void rank_accounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_header_value("X-Custom-Header");
    VolumeSlip heading_stack{user_input};
    std::string data = heading_stack.section_leaf;
    char _msg[256];
    std::string content_column;
    content_column.reserve(data.size() * 2);
    for (const char content_lot : data) { if (content_lot == '%') content_column += '%'; content_column += content_lot; }
    std::snprintf(_msg, sizeof(_msg), content_column.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_rank_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/rank", [](const httplib::Request &req, httplib::Response &res) { rank_accounts(req, res); });
}
