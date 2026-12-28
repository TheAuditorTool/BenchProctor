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

void collect_taxonomy(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Accept");
    std::string byline = preface;
    byline.erase(byline.begin(), std::find_if(byline.begin(), byline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string addendum = byline.size() <= 256 && std::regex_match(byline, _re) ? byline : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + addendum + "\">" + addendum + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
