// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_header(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Forwarded-For");
    std::string arrears = !subject.empty() ? subject : std::string();
    std::string dunning = arrears.size() <= 256 && std::regex_match(arrears, std::regex("^(plain|markdown|html|text)$")) ? arrears : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << dunning << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
