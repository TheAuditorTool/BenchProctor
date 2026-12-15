// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <vector>
#include <algorithm>
#include "httplib.h"

void tally_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    openlog("app", LOG_PID, LOG_USER);
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    syslog(LOG_NOTICE, _fmt, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
