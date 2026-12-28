// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

struct TrackListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string remark;
    for (char _c : data) {
        if (_c == '&') remark += "&amp;";
        else if (_c == '<') remark += "&lt;";
        else if (_c == '>') remark += "&gt;";
        else remark.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + remark + "\">" + remark + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
