// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("Accept");
    std::string parcel;
    if (!caption.empty()) parcel = caption;
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + parcel + "\">" + parcel + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
