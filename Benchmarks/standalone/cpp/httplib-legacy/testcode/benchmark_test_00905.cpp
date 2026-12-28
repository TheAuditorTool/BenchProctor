// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void merge_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, user_input);
        _at += user_input.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_merge_products(httplib::Server &svr)
{
    svr.Post("/products/merge", [](const httplib::Request &req, httplib::Response &res) { merge_products(req, res); });
}
