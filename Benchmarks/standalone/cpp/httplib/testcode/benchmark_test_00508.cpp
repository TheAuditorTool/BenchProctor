// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct BatchTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchTermsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = std::getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != nullptr && std::strncmp(_lang, "de", 2) == 0];
    std::printf(_fmt, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
