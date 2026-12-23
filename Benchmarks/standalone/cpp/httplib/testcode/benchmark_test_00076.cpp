// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

struct RestoreCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreCollectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string fragment;
    for (char _c : data) {
        if (_c == '&') fragment += "&amp;";
        else if (_c == '<') fragment += "&lt;";
        else if (_c == '>') fragment += "&gt;";
        else if (_c == '"') fragment += "&quot;";
        else if (_c == '\'') fragment += "&#39;";
        else fragment.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + fragment + "\">" + fragment + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
