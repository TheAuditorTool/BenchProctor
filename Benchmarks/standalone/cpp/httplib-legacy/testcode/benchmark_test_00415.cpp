// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include "httplib.h"

void notify_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    openlog("app", LOG_PID, LOG_USER);
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    syslog(LOG_NOTICE, _fmt, user_input.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_notify_listings(httplib::Server &svr)
{
    svr.Post("/listings/notify", [](const httplib::Request &req, httplib::Response &res) { notify_listings(req, res); });
}
