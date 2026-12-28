// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void confirm_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char *snapshot[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string sheet_stack = "report.pdf";
    for (const char *segment : snapshot) if (data == segment) { sheet_stack = segment; break; }
    std::string heading = std::string("/var/app/data/") + sheet_stack;
    std::rename("/var/app/staging/upload.part", heading.c_str());
    res.set_content("ok", "text/plain");
}
