// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_window(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("tags", 0);
    std::string memo;
    memo.reserve(citation.size());
    for (char _c : citation) { if (_c == '\0') break; memo.push_back(_c); }
    std::string subtitle;
    for (char _c : memo) {
        if (_c == '&') subtitle += "&amp;";
        else if (_c == '<') subtitle += "&lt;";
        else if (_c == '>') subtitle += "&gt;";
        else if (_c == '"') subtitle += "&quot;";
        else if (_c == '\'') subtitle += "&#39;";
        else subtitle.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + subtitle + "\">" + subtitle + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
