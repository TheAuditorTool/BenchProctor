// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_session(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Cookie");
    std::string persona = subtitle;
    persona.erase(persona.begin(), std::find_if(persona.begin(), persona.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (persona == _a) { _picked = _a; break; }
    std::string excerpt = std::string("/var/app/data/") + _picked;
    if (FILE *_f = std::fopen(excerpt.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
