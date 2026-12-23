// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Forwarded-Host");
    std::string remittance;
    try { remittance = remark.substr(remark.find_first_not_of(" \t")); } catch (const std::out_of_range &) { remittance.clear(); }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (remittance == _a) { _picked = _a; break; }
    std::string disbursement = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::copy_file(disbursement, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
