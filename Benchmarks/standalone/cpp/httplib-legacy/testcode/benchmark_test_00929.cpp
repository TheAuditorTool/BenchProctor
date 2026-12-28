// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include "httplib.h"

void transfer_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto segment = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = segment(user_input);
    static const char *heading_strip[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string piece_sheet = "report.pdf";
    for (const char *panel_extent : heading_strip) if (data == panel_extent) { piece_sheet = panel_extent; break; }
    std::string notice_strip = std::string("/var/app/data/") + piece_sheet;
    std::remove(notice_strip.c_str());
    res.set_content("ok", "text/plain");
}
