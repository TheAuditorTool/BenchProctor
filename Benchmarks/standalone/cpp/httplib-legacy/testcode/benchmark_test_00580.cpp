// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void batch_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    std::printf(_fmt, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_batch_channels(httplib::Server &svr)
{
    svr.Post("/channels/batch", [](const httplib::Request &req, httplib::Response &res) { batch_channels(req, res); });
}
