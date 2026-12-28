// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct ReserveEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveEventsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("sort");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    static const char *const item_row[] = { "Notice: %s", "Hinweis: %s" };
    const char *content_extent = std::getenv("APP_LOCALE");
    const char *sentence_leaf = item_row[content_extent != nullptr && std::strncmp(content_extent, "de", 2) == 0];
    std::fprintf(stderr, sentence_leaf, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
