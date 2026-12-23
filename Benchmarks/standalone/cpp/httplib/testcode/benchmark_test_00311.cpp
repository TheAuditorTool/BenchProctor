// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void notify_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const char *const detail[] = { "Notice: %s", "Hinweis: %s" };
    const char *phrase_sheet = std::getenv("APP_LOCALE");
    const char *field = detail[phrase_sheet != nullptr && std::strncmp(phrase_sheet, "de", 2) == 0];
    std::printf(field, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_notify_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/notify", [](const httplib::Request &req, httplib::Response &res) { notify_invoices(req, res); });
}
