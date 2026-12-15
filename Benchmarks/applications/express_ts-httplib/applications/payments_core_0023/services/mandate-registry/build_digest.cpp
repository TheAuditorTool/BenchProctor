// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("tags", 0);
    const int _len = std::snprintf(nullptr, 0, "%s", headline.c_str());
    std::string disbursement(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&disbursement[0], disbursement.size() + 1, "%s", headline.c_str());
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << disbursement << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
