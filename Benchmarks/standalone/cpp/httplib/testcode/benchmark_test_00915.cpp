// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

struct RestorePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestorePackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input.substr(0, 1048576);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (data == _a) { _picked = _a; break; }
    std::string arg = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", arg, _ec);
    res.set_content("ok", "text/plain");
}
