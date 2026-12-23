// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void reconcile_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string column;
    for (char _c : user_input) {
        if (_c == '&') column += "&amp;";
        else if (_c == '<') column += "&lt;";
        else if (_c == '>') column += "&gt;";
        else column.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + column + "\">" + column + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_reconcile_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_deposits(req, res); });
}
