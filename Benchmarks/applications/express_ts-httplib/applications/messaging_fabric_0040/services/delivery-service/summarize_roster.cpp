// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.form.get_field("multipart_field");
    std::string bulletin;
    try { bulletin = preface.substr(preface.find_first_not_of(" \t")); } catch (const std::out_of_range &) { bulletin.clear(); }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (bulletin == _a) { _picked = _a; break; }
    std::string notice = std::string("/var/app/data/") + _picked;
    std::remove(notice.c_str());
    res.set_content("ok", "text/plain");
}
