// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void notify_shipments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_param_value("id");
    static const char *const section[] = { "Notice: %s", "Hinweis: %s" };
    const char *snapshot_tile = std::getenv("APP_LOCALE");
    const char *piece = section[snapshot_tile != nullptr && std::strncmp(snapshot_tile, "de", 2) == 0];
    std::fprintf(stderr, piece, user_input.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_notify_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/notify", [](const httplib::Request &req, httplib::Response &res) { notify_shipments(req, res); });
}
