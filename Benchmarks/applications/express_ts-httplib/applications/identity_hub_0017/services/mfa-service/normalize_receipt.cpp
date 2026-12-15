// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("Cookie");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string persona = _bounded(notice);
    std::string subject;
    for (char _c : persona) {
        if (_c == '&') subject += "&amp;";
        else if (_c == '<') subject += "&lt;";
        else if (_c == '>') subject += "&gt;";
        else if (_c == '"') subject += "&quot;";
        else if (_c == '\'') subject += "&#39;";
        else subject.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << subject << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
