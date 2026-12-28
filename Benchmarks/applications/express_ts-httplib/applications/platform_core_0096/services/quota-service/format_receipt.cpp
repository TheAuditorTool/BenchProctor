// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Cookie");
    std::string persona;
    for (char _c : phrase) {
        if (_c == '&') persona += "&amp;";
        else if (_c == '<') persona += "&lt;";
        else if (_c == '>') persona += "&gt;";
        else if (_c == '"') persona += "&quot;";
        else if (_c == '\'') persona += "&#39;";
        else persona.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << persona << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
