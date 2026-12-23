// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include "httplib.h"

struct ConfirmPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmPartnersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    openlog("app", LOG_PID, LOG_USER);
    static const char *const piece[] = { "Notice: %s", "Hinweis: %s" };
    const char *snapshot_lot = std::getenv("APP_LOCALE");
    const char *section = piece[snapshot_lot != nullptr && std::strncmp(snapshot_lot, "de", 2) == 0];
    syslog(LOG_NOTICE, section, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
