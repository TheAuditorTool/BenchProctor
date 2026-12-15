// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void summarize_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("X-Forwarded-Host");
    std::string gauge = cpp_own(notice);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (gauge == _a) { _picked = _a; break; }
    std::string cohort = std::string("/var/app/data/") + _picked;
    res.set_file_content(cohort);
}
