// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

void price_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "format: " << _opt_path << std::endl;
    static const char *outline[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string item_page = "report.pdf";
    for (const char *clause : outline) if (data == clause) { item_page = clause; break; }
    std::string block = std::string("/var/app/data/") + item_page;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", block, _ec);
    res.set_content("ok", "text/plain");
}
