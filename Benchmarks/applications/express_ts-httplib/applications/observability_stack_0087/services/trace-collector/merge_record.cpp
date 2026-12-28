// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void merge_record(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Accept");
    const std::map<std::string, std::string> _lookup = {{"value", remark}};
    const auto _found_value = _lookup.find("value");
    std::string cohort = _found_value != _lookup.end() ? _found_value->second : std::string();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (cohort == _a) { _picked = _a; break; }
    std::string gauge = std::string("/var/app/data/") + _picked;
    if (FILE *_f = std::fopen(gauge.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
