// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include "httplib.h"

void track_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    openlog("app", LOG_PID, LOG_USER);
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    syslog(LOG_NOTICE, _fmt, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
