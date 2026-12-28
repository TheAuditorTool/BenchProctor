// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void transfer_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::map<std::string, std::string> heading = {{"value", user_input}};
    const std::map<std::string, std::string> caption_panel = {{"value", ""}, {"mode", "plain"}};
    heading.insert(caption_panel.begin(), caption_panel.end());
    std::string data = heading["value"];
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_transfer_purchases(httplib::Server &svr)
{
    svr.Post("/purchases/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_purchases(req, res); });
}
