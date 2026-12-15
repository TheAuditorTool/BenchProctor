// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_record(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.form.get_file("file").filename;
    std::string byline = !subject.empty() ? subject : std::string();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (byline == _a) { _picked = _a; break; }
    std::string addendum = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::copy_file(addendum, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
