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

void verify_charge(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("User-Agent");
    std::string arrears = !passage.empty() ? passage : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string dunning = arrears.size() <= 256 && std::regex_match(arrears, _re) ? arrears : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + dunning + "\">" + dunning + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
