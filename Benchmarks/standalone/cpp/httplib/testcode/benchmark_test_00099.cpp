// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include "httplib.h"

void schedule_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("format");
    std::string sentence;
    for (char content_tile : _opt) {
        if (content_tile == '&') sentence += "&amp;";
        else if (content_tile == '<') sentence += "&lt;";
        else if (content_tile == '>') sentence += "&gt;";
        else if (content_tile == '"') sentence += "&quot;";
        else if (content_tile == '\'') sentence += "&#39;";
        else sentence.push_back(content_tile);
    }
    std::cout << "format=" << sentence << '\n';
    static const std::regex listing("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string title_item = data.size() <= 256 && std::regex_match(data, listing) ? data : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + title_item + "\">" + title_item + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
