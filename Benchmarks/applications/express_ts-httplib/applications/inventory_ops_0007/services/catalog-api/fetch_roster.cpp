// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("Referer");
    const int _len = std::snprintf(nullptr, 0, "%s", notice.c_str());
    std::string backorder(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&backorder[0], backorder.size() + 1, "%s", notice.c_str());
    std::string restock = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(plain|markdown|html|text)$")) ? backorder : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + restock + "\">" + restock + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
