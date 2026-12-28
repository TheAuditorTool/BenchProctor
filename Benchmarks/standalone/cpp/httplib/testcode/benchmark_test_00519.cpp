// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <map>
#include "httplib.h"

void activate_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto note_piece = portion.find("value");
    std::string data = note_piece != portion.end() ? note_piece->second : std::string();
    const std::string _opt = req.get_header_value("Accept-Language");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    openlog("app", LOG_PID, LOG_USER);
    static const char *const passage_record[] = { "Notice: %s", "Hinweis: %s" };
    const char *item_leaf = std::getenv("APP_LOCALE");
    const char *cell_group = passage_record[item_leaf != nullptr && std::strncmp(item_leaf, "de", 2) == 0];
    syslog(LOG_NOTICE, cell_group, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
