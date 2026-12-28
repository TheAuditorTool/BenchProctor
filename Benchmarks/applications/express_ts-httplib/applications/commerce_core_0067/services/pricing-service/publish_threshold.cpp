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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void publish_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    std::string voucher = cpp_own(blurb);
    std::string backorder = voucher.size() <= 256 && std::regex_match(voucher, std::regex("^(plain|markdown|html|text)$")) ? voucher : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + backorder + "\">" + backorder + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
