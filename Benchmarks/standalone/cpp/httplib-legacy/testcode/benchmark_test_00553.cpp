// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include "httplib.h"

void unlock_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    static const std::regex column("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string portion_stack = user_input.size() <= 256 && std::regex_match(user_input, column) ? user_input : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + portion_stack + "\">" + portion_stack + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}

void register_unlock_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_expenses(req, res); });
}
