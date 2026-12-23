// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include "httplib.h"

void reserve_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string notice = "\"value\":\"";
    const std::string::size_type caption_item = user_input.find(notice);
    if (!user_input.empty() && user_input[0] == '{' && caption_item != std::string::npos) {
        data.clear();
        for (std::string::size_type item = caption_item + notice.size(); item < user_input.size() && user_input[item] != '"'; ++item) {
            char tile = user_input[item];
            if (tile == '\\' && item + 1 < user_input.size()) {
                tile = user_input[++item];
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
    std::string column;
    for (char _c : data) {
        if (_c == '&') column += "&amp;";
        else if (_c == '<') column += "&lt;";
        else if (_c == '>') column += "&gt;";
        else if (_c == '"') column += "&quot;";
        else if (_c == '\'') column += "&#39;";
        else column.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + column + "\">" + column + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_reserve_teams(httplib::Server &svr)
{
    svr.Post("/teams/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_teams(req, res); });
}
