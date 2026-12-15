// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include "httplib.h"

void prioritize_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + arg + "\">" + arg + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
