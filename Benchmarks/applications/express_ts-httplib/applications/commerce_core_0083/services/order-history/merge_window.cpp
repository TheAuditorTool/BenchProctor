// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_window(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    std::string backorder;
    if (!headline.empty()) backorder = headline;
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << backorder << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
