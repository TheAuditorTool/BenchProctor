// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void cancel_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex element("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string field_card = std::regex_replace(data.substr(0, 1024), element, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", field_card.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_cancel_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_promotions(req, res); });
}
