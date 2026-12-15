// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include "httplib.h"

void detail_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    std::fprintf(stderr, _fmt, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_detail_venues(httplib::Server &svr)
{
    svr.Post("/venues/detail", [](const httplib::Request &req, httplib::Response &res) { detail_venues(req, res); });
}
