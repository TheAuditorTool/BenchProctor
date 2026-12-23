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

void publish_allocation(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.matches[1].str();
    std::string restock = !heading.empty() ? heading : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string backorder = restock.size() <= 256 && std::regex_match(restock, _re) ? restock : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + backorder + "\">" + backorder + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
