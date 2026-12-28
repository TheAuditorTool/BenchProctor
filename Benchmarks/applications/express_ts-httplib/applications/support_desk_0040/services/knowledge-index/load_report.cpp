// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_report(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Forwarded-For");
    const int _len = std::snprintf(nullptr, 0, "%s", wording.c_str());
    std::string grievance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&grievance[0], grievance.size() + 1, "%s", wording.c_str());
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(plain|markdown|html|text)$")) ? grievance : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + inquiry + "\">" + inquiry + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
