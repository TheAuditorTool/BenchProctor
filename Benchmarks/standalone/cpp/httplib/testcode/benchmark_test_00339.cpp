// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void batch_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = cpp_own(user_input);
    std::string listing;
    for (char _c : data) {
        if (_c == '&') listing += "&amp;";
        else if (_c == '<') listing += "&lt;";
        else if (_c == '>') listing += "&gt;";
        else listing.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + listing + "\">" + listing + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
