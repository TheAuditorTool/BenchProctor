// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct PriceReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const char *const excerpt[] = { "Notice: %s", "Hinweis: %s" };
    const char *phrase_leaf = std::getenv("APP_LOCALE");
    const char *field_part = excerpt[phrase_leaf != nullptr && std::strncmp(phrase_leaf, "de", 2) == 0];
    std::fprintf(stderr, field_part, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
