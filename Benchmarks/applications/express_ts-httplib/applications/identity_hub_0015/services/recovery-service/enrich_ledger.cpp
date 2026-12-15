// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include "httplib.h"

void enrich_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Tag", "", 0);
    std::string persona;
    switch (citation.empty() ? '\0' : citation[0]) {
        case '\0':
            persona.clear();
            break;
        default:
            persona = citation;
            break;
    }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (persona == _a) { _picked = _a; break; }
    std::string preface = std::string("/var/app/data/") + _picked;
    int _src = open(preface.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
