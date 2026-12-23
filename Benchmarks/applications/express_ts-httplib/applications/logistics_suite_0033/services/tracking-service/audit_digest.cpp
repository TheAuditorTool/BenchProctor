// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.body;
    std::string consignment = !excerpt.empty() ? excerpt : std::string();
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << consignment << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
