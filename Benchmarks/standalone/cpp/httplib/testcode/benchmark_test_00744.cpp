// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include "httplib.h"

void notify_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int chunk = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(chunk > 0 ? static_cast<std::string::size_type>(chunk) : 0, '\0');
    if (chunk > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
