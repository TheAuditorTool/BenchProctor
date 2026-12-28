// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void close_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("format");
    std::string title;
    for (char content_column : _opt) {
        if (content_column == '&') title += "&amp;";
        else if (content_column == '<') title += "&lt;";
        else if (content_column == '>') title += "&gt;";
        else if (content_column == '"') title += "&quot;";
        else if (content_column == '\'') title += "&#39;";
        else title.push_back(content_column);
    }
    std::cout << "format=" << title << '\n';
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
