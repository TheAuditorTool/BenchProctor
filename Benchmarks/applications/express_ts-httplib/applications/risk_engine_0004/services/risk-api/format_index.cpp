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

void format_index(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Forwarded-Host");
    std::string grievance = subtitle;
    grievance.erase(grievance.begin(), std::find_if(grievance.begin(), grievance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string verdict = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + verdict + "\">" + verdict + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
