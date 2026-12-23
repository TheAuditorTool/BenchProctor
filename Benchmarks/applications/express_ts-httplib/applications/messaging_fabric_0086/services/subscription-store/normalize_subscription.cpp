// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_subscription(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Tag", "", 0);
    std::string bulletin = remark;
    bulletin.erase(std::remove(bulletin.begin(), bulletin.end(), '\0'), bulletin.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string blurb = bulletin.size() <= 256 && std::regex_match(bulletin, _re) ? bulletin : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << blurb << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
