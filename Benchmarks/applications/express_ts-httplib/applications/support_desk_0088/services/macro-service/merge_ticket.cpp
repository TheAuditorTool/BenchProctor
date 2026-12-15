// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_ticket(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Origin");
    std::string grievance = phrase;
    grievance.erase(grievance.begin(), std::find_if(grievance.begin(), grievance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (grievance == _a) { _picked = _a; break; }
    std::string inquiry = std::string("/var/app/data/") + _picked;
    res.set_file_content(inquiry);
}
