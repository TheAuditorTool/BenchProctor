// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("Referer");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + tagline + "\">" + tagline + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
