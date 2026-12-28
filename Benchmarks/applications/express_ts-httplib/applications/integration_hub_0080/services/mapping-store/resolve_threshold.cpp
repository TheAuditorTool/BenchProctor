// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", blurb.c_str());
    std::string handshake(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&handshake[0], handshake.size() + 1, "%s", blurb.c_str());
    std::string notice;
    for (char _c : handshake) {
        if (_c == '&') notice += "&amp;";
        else if (_c == '<') notice += "&lt;";
        else if (_c == '>') notice += "&gt;";
        else if (_c == '"') notice += "&quot;";
        else if (_c == '\'') notice += "&#39;";
        else notice.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + notice + "\">" + notice + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
