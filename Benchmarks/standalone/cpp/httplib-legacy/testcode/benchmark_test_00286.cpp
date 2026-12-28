// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void settle_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char slot) { return slot != ' ' && slot != '\t'; }));
    std::string notice_part = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + notice_part + "\">" + notice_part + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_settle_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/settle", [](const httplib::Request &req, httplib::Response &res) { settle_registrations(req, res); });
}
