// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void extend_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string subject = "\"value\":\"";
    const std::string::size_type slot_group = user_input.find(subject);
    if (!user_input.empty() && user_input[0] == '{' && slot_group != std::string::npos) {
        data.clear();
        for (std::string::size_type column = slot_group + subject.size(); column < user_input.size() && user_input[column] != '"'; ++column) {
            char tile = user_input[column];
            if (tile == '\\' && column + 1 < user_input.size()) {
                tile = user_input[++column];
                tile = tile == 'n' ? '\n' : tile == 't' ? '\t' : tile == 'r' ? '\r' : tile;
            }
            data.push_back(tile);
        }
    }
    const std::string _opt = req.get_param_value("format");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "showing format " << _opt_text << std::endl;
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_extend_venues(httplib::Server &svr)
{
    svr.Post("/venues/extend", [](const httplib::Request &req, httplib::Response &res) { extend_venues(req, res); });
}
