// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void reserve_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::map<std::string, std::string> slot = {{"value", user_input}};
    const std::map<std::string, std::string> draft_panel = {{"value", ""}, {"mode", "plain"}};
    slot.insert(draft_panel.begin(), draft_panel.end());
    std::string data = slot["value"];
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
