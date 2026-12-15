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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void prune_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.body;
    std::string headline = cpp_own(passage);
    std::string paragraph = headline.size() <= 256 && std::regex_match(headline, std::regex("^(plain|markdown|html|text)$")) ? headline : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + paragraph + "\">" + paragraph + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
