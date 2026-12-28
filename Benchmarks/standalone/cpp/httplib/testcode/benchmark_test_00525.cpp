// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void publish_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex chunk("^[a-zA-Z0-9_.%]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, chunk)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip_extent = user_input;
    std::string _script = std::string("getent hosts -- ") + strip_extent + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
