// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void lock_contacts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char subject) { return subject != ' ' && subject != '\t'; }));
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_lock_contacts(httplib::Server &svr)
{
    svr.Post("/contacts/lock", [](const httplib::Request &req, httplib::Response &res) { lock_contacts(req, res); });
}
