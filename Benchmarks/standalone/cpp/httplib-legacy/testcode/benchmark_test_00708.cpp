// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void activate_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string outline;
    for (char _c : user_input) {
        if (_c == '&') outline += "&amp;";
        else if (_c == '<') outline += "&lt;";
        else if (_c == '>') outline += "&gt;";
        else outline.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + outline + "\">" + outline + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
