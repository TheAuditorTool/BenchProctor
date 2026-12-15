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

void format_config(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Cookie");
    std::string montage = memo.size() <= 256 && std::regex_match(memo, std::regex("^(plain|markdown|html|text)$")) ? memo : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + montage + "\">" + montage + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
