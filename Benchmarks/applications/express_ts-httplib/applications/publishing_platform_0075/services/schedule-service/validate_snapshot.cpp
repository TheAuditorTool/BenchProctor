// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.form.get_file("upload").content;
    std::string addendum = caption;
    addendum.erase(std::remove(addendum.begin(), addendum.end(), '\0'), addendum.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string byline = addendum.size() <= 256 && std::regex_match(addendum, _re) ? addendum : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + byline + "\">" + byline + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
