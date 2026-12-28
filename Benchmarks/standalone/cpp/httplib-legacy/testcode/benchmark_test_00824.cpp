// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include "httplib.h"

void create_dispatches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_create_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/create", [](const httplib::Request &req, httplib::Response &res) { create_dispatches(req, res); });
}
