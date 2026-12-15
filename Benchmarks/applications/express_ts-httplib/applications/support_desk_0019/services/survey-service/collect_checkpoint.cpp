// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string grievance;
    grievance.reserve(note.size());
    for (char _c : note) { if (_c == '\0') break; grievance.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + inquiry + "\">" + inquiry + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
