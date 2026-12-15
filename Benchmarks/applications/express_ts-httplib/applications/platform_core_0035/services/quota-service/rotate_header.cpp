// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_header(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Tag", "", 0);
    std::string persona;
    if (!subject.empty()) persona = subject;
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << persona << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
