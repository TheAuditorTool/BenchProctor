// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void reserve_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string title;
    for (char _c : data) {
        if (_c == '&') title += "&amp;";
        else if (_c == '<') title += "&lt;";
        else if (_c == '>') title += "&gt;";
        else title.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + title + "\">" + title + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
