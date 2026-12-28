// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include "httplib.h"

struct PauseClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex cell_piece("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string sample_card = data.size() <= 256 && std::regex_match(data, cell_piece) ? data : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + sample_card + "\">" + sample_card + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
