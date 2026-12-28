// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <functional>
#include "httplib.h"

void reschedule_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    auto excerpt = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = excerpt(user_input);
    openlog("app", LOG_PID, LOG_USER);
    static const char *const passage_panel[] = { "Notice: %s", "Hinweis: %s" };
    const char *detail_batch = std::getenv("APP_LOCALE");
    const char *heading_strip = passage_panel[detail_batch != nullptr && std::strncmp(detail_batch, "de", 2) == 0];
    syslog(LOG_NOTICE, heading_strip, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
