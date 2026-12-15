// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("tags", 0);
    std::string cohort;
    for (char _c : snippet) {
        if (_c == '&') cohort += "&amp;";
        else if (_c == '<') cohort += "&lt;";
        else if (_c == '>') cohort += "&gt;";
        else if (_c == '"') cohort += "&quot;";
        else if (_c == '\'') cohort += "&#39;";
        else cohort.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + cohort + "\">" + cohort + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
