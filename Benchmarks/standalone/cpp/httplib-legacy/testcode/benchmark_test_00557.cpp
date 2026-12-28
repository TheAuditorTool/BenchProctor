// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void assign_inspections(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input = req.body;
    const std::string::size_type draft = 1048576;
    auto record_entry = [draft](const std::string &page_field) { return page_field.size() > draft ? page_field.substr(0, draft) : page_field; };
    std::string data = record_entry(user_input);
    std::string cell_tile;
    cell_tile.reserve(data.size() * 2);
    for (const char memo_stack : data) { if (memo_stack == '%') cell_tile += '%'; cell_tile += memo_stack; }
    std::printf(cell_tile.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
