// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void approve_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string slot;
    for (char _c : user_input) {
        if (_c == '&') slot += "&amp;";
        else if (_c == '<') slot += "&lt;";
        else if (_c == '>') slot += "&gt;";
        else slot.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + slot + "\">" + slot + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
