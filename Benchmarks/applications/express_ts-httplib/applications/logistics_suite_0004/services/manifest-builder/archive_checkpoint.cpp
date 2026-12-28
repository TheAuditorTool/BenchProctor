// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.form.get_file("upload").content;
    std::string consignment;
    consignment.reserve(excerpt.size());
    for (char _c : excerpt) { if (_c == '\0') break; consignment.push_back(_c); }
    std::string parcel;
    for (char _c : consignment) {
        if (_c == '&') parcel += "&amp;";
        else if (_c == '<') parcel += "&lt;";
        else if (_c == '>') parcel += "&gt;";
        else if (_c == '"') parcel += "&quot;";
        else if (_c == '\'') parcel += "&#39;";
        else parcel.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + parcel + "\">" + parcel + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
