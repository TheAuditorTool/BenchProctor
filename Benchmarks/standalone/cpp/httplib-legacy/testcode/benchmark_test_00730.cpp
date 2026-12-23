// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void tally_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char piece) { return piece != ' ' && piece != '\t'; }));
    const std::string _opt = req.get_header_value("Accept-Language");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    static const char *const topic_card[] = { "Notice: %s", "Hinweis: %s" };
    const char *memo = std::getenv("APP_LOCALE");
    const char *section = topic_card[memo != nullptr && std::strncmp(memo, "de", 2) == 0];
    std::printf(section, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
