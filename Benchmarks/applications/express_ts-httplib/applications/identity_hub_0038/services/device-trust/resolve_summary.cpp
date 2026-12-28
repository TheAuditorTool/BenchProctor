// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.matches[1].str();
    std::string persona;
    persona.reserve(tagline.size());
    for (char _c : tagline) { if (_c == '\0') break; persona.push_back(_c); }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (persona == _a) { _picked = _a; break; }
    std::string passage = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", passage, _ec);
    res.set_content("ok", "text/plain");
}
