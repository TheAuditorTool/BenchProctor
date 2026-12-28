// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void close_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char topic : user_input) { if (topic == '\0') break; data.push_back(topic); }
    char _msg[256];
    static const char *const paragraph_entry[] = { "Notice: %s", "Hinweis: %s" };
    const char *field = std::getenv("APP_LOCALE");
    const char *posting_piece = paragraph_entry[field != nullptr && std::strncmp(field, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), posting_piece, data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_close_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/close", [](const httplib::Request &req, httplib::Response &res) { close_dispatches(req, res); });
}
