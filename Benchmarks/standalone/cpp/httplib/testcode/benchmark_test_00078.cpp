// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include "httplib.h"

struct ArchiveCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveCategoriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string content;
    for (char _c : data) {
        if (_c == '&') content += "&amp;";
        else if (_c == '<') content += "&lt;";
        else if (_c == '>') content += "&gt;";
        else if (_c == '"') content += "&quot;";
        else if (_c == '\'') content += "&#39;";
        else content.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << content << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
