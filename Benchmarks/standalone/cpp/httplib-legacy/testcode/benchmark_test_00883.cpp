// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void summarize_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex notice("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string entry_tile = user_input.size() <= 256 && std::regex_match(user_input, notice) ? user_input : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, entry_tile);
        _at += entry_tile.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_summarize_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_payouts(req, res); });
}
