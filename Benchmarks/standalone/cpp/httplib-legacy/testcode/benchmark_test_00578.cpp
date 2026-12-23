// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void hold_suppliers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex caption("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, caption)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card_part = data;
    std::string notice = std::string("ls -- ") + card_part;
    std::system(notice.c_str());
    res.set_content("ok", "text/plain");
}
