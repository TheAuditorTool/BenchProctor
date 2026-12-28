// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Cookie");
    std::string rendition;
    rendition.reserve(remark.size());
    for (char _c : remark) { if (_c == '\0') break; rendition.push_back(_c); }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (rendition == _a) { _picked = _a; break; }
    std::string montage = std::string("/var/app/data/") + _picked;
    std::ifstream _in(montage);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
