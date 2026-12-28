// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Forwarded-Host");
    std::string montage;
    if (!remark.empty()) montage = remark;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string rendition = montage.size() <= 256 && std::regex_match(montage, _re) ? montage : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << rendition << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
