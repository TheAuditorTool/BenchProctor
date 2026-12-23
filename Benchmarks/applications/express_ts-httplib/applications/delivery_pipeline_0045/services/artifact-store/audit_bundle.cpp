// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.body;
    std::string tagline;
    tagline.reserve(paragraph.size());
    for (char _c : paragraph) { if (_c == '\0') break; tagline.push_back(_c); }
    std::string wording = tagline.size() <= 256 && std::regex_match(tagline, std::regex("^(plain|markdown|html|text)$")) ? tagline : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + wording + "\">" + wording + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
