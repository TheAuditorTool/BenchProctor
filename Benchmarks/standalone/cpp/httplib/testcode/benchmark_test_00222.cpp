// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void close_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const int segment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment > 0 ? static_cast<std::string::size_type>(segment) : 0, '\0');
    if (segment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const char *panel_part[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string notice = "report.pdf";
    for (const char *clause : panel_part) if (data == clause) { notice = clause; break; }
    std::string block = std::string("/var/app/data/") + notice;
    std::remove(block.c_str());
    res.set_content("ok", "text/plain");
}
