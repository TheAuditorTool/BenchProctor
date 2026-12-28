// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include "httplib.h"

void publish_locations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    openlog("app", LOG_PID, LOG_USER);
    static const char *const content[] = { "Notice: %s", "Hinweis: %s" };
    const char *clause_record = std::getenv("APP_LOCALE");
    const char *cell_lot = content[clause_record != nullptr && std::strncmp(clause_record, "de", 2) == 0];
    syslog(LOG_NOTICE, cell_lot, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
