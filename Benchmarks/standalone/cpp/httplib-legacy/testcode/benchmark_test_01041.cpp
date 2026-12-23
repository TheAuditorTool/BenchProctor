// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void list_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string entry = std::string("ls -- ") + data;
    std::system(entry.c_str());
    res.set_content("ok", "text/plain");
}

void register_list_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/list", [](const httplib::Request &req, httplib::Response &res) { list_subscriptions(req, res); });
}
