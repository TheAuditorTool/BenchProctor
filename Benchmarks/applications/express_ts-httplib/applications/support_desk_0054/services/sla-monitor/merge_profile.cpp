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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void merge_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("Accept");
    std::string inquiry = cpp_own(footnote);
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string grievance = inquiry.size() <= 256 && std::regex_match(inquiry, _re) ? inquiry : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << grievance << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
