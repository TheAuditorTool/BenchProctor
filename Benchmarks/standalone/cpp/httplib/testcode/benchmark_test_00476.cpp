// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <map>
#include "httplib.h"

struct TrackWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> topic = {{"value", user_input}};
    const auto passage_field = topic.find("value");
    std::string data = passage_field != topic.end() ? passage_field->second : std::string();
    const std::string _opt = req.get_header_value("Accept-Language");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
