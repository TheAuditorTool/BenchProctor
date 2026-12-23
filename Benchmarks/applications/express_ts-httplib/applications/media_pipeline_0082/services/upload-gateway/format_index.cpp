// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_index(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Forwarded-Host");
    std::string::size_type _trim_end = subtitle.size();
    while (_trim_end > 0 && (subtitle[_trim_end - 1] == ' ' || subtitle[_trim_end - 1] == '\t')) --_trim_end;
    std::string montage = subtitle.substr(0, _trim_end);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (montage == _a) { _picked = _a; break; }
    std::string rendition = std::string("/var/app/data/") + _picked;
    res.set_file_content(rendition);
}
