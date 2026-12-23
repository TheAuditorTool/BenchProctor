// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.body;
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string note = snippet.substr(0, _trim_end);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (note == _a) { _picked = _a; break; }
    std::string transcript = std::string("/var/app/data/") + _picked;
    std::remove(transcript.c_str());
    res.set_content("ok", "text/plain");
}
