// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void notify_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment) { return fragment != ' ' && fragment != '\t'; }));
    static const std::regex listing_line("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string page = data.size() <= 256 && std::regex_match(data, listing_line) ? data : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + page + "\">" + page + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
