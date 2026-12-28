// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", tagline.c_str());
    std::string byline(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&byline[0], byline.size() + 1, "%s", tagline.c_str());
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (byline == _a) { _picked = _a; break; }
    std::string addendum = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::copy_file(addendum, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
