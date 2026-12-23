// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void schedule_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex tile("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string posting_field = data.size() <= 256 && std::regex_match(data, tile) ? data : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + posting_field + "\">" + posting_field + "</div>", "text/html");
}
