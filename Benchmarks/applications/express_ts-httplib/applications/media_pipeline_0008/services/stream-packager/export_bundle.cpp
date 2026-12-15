// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void export_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", note}};
    const auto _found_value = _lookup.find("value");
    std::string montage = _found_value != _lookup.end() ? _found_value->second : std::string();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (montage == _a) { _picked = _a; break; }
    std::string rendition = std::string("/var/app/data/") + _picked;
    std::ifstream _in(rendition);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
