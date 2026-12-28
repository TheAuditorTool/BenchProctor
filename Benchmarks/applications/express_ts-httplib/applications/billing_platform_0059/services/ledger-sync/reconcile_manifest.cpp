// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Cookie");
    std::string::size_type _trim_end = wording.size();
    while (_trim_end > 0 && (wording[_trim_end - 1] == ' ' || wording[_trim_end - 1] == '\t')) --_trim_end;
    std::string remittance = wording.substr(0, _trim_end);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (remittance == _a) { _picked = _a; break; }
    std::string dunning = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", dunning, _ec);
    res.set_content("ok", "text/plain");
}
