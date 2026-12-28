// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct FolioRow { std::string subject; };

void transfer_budgets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_header_value("X-Custom-Header");
    FolioRow posting_card{user_input};
    std::string data = posting_card.subject;
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_transfer_budgets(httplib::Server &svr)
{
    svr.Post("/budgets/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_budgets(req, res); });
}
