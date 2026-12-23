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

void verify_index(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("Referer");
    std::string arrears = !paragraph.empty() ? paragraph : std::string();
    std::string remittance = arrears.size() <= 256 && std::regex_match(arrears, std::regex("^(plain|markdown|html|text)$")) ? arrears : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + remittance + "\">" + remittance + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
