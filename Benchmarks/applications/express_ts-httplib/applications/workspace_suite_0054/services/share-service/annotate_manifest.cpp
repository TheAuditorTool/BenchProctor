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

void annotate_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string wording = _bounded(blurb);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (wording == _a) { _picked = _a; break; }
    std::string note = std::string("/var/app/data/") + _picked;
    std::ifstream _in(note);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
