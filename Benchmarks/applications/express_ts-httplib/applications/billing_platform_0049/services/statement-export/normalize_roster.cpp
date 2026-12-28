// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.body;
    std::string dunning;
    try { dunning = citation.substr(citation.find_first_not_of(" \t")); } catch (const std::out_of_range &) { dunning.clear(); }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (dunning == _a) { _picked = _a; break; }
    std::string remittance = std::string("/var/app/data/") + _picked;
    res.set_file_content(remittance);
}
