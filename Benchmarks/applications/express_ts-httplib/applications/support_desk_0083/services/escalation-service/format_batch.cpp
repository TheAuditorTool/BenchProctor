// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void format_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Forwarded-Host");
    std::string grievance = cpp_own(snippet);
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(plain|markdown|html|text)$")) ? grievance : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << inquiry << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
