// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void archive_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Forwarded-Host");
    std::string backorder = cpp_own(preface);
    std::string restock;
    for (char _c : backorder) {
        if (_c == '&') restock += "&amp;";
        else if (_c == '<') restock += "&lt;";
        else if (_c == '>') restock += "&gt;";
        else if (_c == '"') restock += "&quot;";
        else if (_c == '\'') restock += "&#39;";
        else restock.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + restock + "\">" + restock + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
