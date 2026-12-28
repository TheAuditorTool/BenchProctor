// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

struct AssignPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignPackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const char *const field_group[] = { "Notice: %s", "Hinweis: %s" };
    const char *block_item = std::getenv("APP_LOCALE");
    const char *notice_slip = field_group[block_item != nullptr && std::strncmp(block_item, "de", 2) == 0];
    std::fprintf(stderr, notice_slip, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
