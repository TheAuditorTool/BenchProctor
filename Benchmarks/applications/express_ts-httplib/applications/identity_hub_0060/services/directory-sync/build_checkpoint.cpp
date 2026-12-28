// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("Cookie");
    std::string persona;
    for (std::string::size_type _i = 0; _i < paragraph.size(); ++_i) {
        if (paragraph[_i] == '%' && _i + 2 < paragraph.size()) {
            persona.push_back((char)std::strtol(paragraph.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(paragraph[_i]); }
    }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (persona == _a) { _picked = _a; break; }
    std::string blurb = std::string("/var/app/data/") + _picked;
    std::ifstream _in(blurb);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
