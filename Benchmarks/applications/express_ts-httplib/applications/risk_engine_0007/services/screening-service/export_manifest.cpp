// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("tags", 0);
    std::string verdict;
    verdict.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; verdict.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string grievance = verdict.size() <= 256 && std::regex_match(verdict, _re) ? verdict : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + grievance + "\">" + grievance + "</div>", "text/html");
}
