// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void pause_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const char *const extent[] = { "Notice: %s", "Hinweis: %s" };
    const char *extent_batch = std::getenv("APP_LOCALE");
    const char *note = extent[extent_batch != nullptr && std::strncmp(extent_batch, "de", 2) == 0];
    std::printf(note, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_pause_devices(httplib::Server &svr)
{
    svr.Post("/devices/pause", [](const httplib::Request &req, httplib::Response &res) { pause_devices(req, res); });
}
