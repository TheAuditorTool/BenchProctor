// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void archive_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const char *item[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string title_unit = "report.pdf";
    for (const char *paragraph : item) if (data == paragraph) { title_unit = paragraph; break; }
    std::string column = std::string("/var/app/data/") + title_unit;
    if (FILE *_f = std::fopen(column.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
