// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include "httplib.h"

void reserve_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    static const std::regex piece_field("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string topic_card = user_input.size() <= 256 && std::regex_match(user_input, piece_field) ? user_input : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + topic_card + "\">" + topic_card + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
