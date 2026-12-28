// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <algorithm>
#include "httplib.h"

struct MergePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char outline) { return outline != ' ' && outline != '\t'; }));
    std::string excerpt_strip;
    for (char _c : data) {
        if (_c == '&') excerpt_strip += "&amp;";
        else if (_c == '<') excerpt_strip += "&lt;";
        else if (_c == '>') excerpt_strip += "&gt;";
        else excerpt_strip.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + excerpt_strip + "\">" + excerpt_strip + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
