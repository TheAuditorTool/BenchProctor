// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

void assign_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string caption = user_input;
    if (!caption.empty() && (caption[0] == '=' || caption[0] == '+' || caption[0] == '-' || caption[0] == '@' || caption[0] == '\t' || caption[0] == '\r')) caption.insert(caption.begin(), '\'');
    std::string block_leaf = "\"";
    for (char posting : caption) { if (posting == '"') block_leaf += '"'; block_leaf += posting; }
    block_leaf += '"';
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", block_leaf.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
