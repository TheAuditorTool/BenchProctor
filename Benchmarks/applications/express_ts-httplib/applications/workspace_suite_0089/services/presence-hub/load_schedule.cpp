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

void load_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.body;
    std::string::size_type _trim_end = synopsis.size();
    while (_trim_end > 0 && (synopsis[_trim_end - 1] == ' ' || synopsis[_trim_end - 1] == '\t')) --_trim_end;
    std::string footnote = synopsis.substr(0, _trim_end);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (footnote == _a) { _picked = _a; break; }
    std::string transcript = std::string("/var/app/data/") + _picked;
    std::ifstream _in(transcript);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
