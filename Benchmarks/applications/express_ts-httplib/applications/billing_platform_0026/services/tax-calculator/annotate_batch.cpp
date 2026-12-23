// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Forwarded-Host");
    std::string remittance = subtitle;
    remittance.erase(remittance.begin(), std::find_if(remittance.begin(), remittance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (remittance == _a) { _picked = _a; break; }
    std::string arrears = std::string("/var/app/data/") + _picked;
    res.set_file_content(arrears);
}
