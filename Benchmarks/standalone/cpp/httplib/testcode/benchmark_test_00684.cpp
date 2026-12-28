// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include "httplib.h"

void reopen_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int cell = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(cell > 0 ? static_cast<std::string::size_type>(cell) : 0, '\0');
    if (cell > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string block_field = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + block_field + "\">" + block_field + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
