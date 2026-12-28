// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void detail_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string entry_lot;
    for (char _c : data) {
        if (_c == '&') entry_lot += "&amp;";
        else if (_c == '<') entry_lot += "&lt;";
        else if (_c == '>') entry_lot += "&gt;";
        else if (_c == '"') entry_lot += "&quot;";
        else if (_c == '\'') entry_lot += "&#39;";
        else entry_lot.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + entry_lot + "\">" + entry_lot + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_detail_partners(httplib::Server &svr)
{
    svr.Post("/partners/detail", [](const httplib::Request &req, httplib::Response &res) { detail_partners(req, res); });
}
