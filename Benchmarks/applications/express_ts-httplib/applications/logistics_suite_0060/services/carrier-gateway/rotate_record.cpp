// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_record(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("field");
    std::string parcel;
    parcel.reserve(wording.size());
    for (char _c : wording) { if (_c == '\0') break; parcel.push_back(_c); }
    std::string consignment;
    for (char _c : parcel) {
        if (_c == '&') consignment += "&amp;";
        else if (_c == '<') consignment += "&lt;";
        else if (_c == '>') consignment += "&gt;";
        else if (_c == '"') consignment += "&quot;";
        else if (_c == '\'') consignment += "&#39;";
        else consignment.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << consignment << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
