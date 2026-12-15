// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Custom-Header");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string bulletin = _bounded(caption);
    std::string summary;
    for (char _c : bulletin) {
        if (_c == '&') summary += "&amp;";
        else if (_c == '<') summary += "&lt;";
        else if (_c == '>') summary += "&gt;";
        else if (_c == '"') summary += "&quot;";
        else if (_c == '\'') summary += "&#39;";
        else summary.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << summary << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
