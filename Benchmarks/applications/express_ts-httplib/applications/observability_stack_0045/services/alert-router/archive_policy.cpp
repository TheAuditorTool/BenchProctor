// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("tags", 0);
    std::string cohort;
    if (!heading.empty()) cohort = heading;
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << cohort << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
