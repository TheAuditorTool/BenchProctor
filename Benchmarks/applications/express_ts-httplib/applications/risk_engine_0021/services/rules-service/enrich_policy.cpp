// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("X-Forwarded-Host");
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string verdict = quotation.size() <= 256 && std::regex_match(quotation, _re) ? quotation : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << verdict << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
