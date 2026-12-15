// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_header(const httplib::Request &, httplib::Response &res)
{
    const char *heading_env = std::getenv("INTEGRATIONS_INPUT_0065");
    std::string heading = heading_env ? std::string(heading_env) : std::string();
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string handshake = _bounded(heading);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (handshake.size() > 256 || !std::regex_match(handshake, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subtitle = handshake;
    std::string _cmd = std::string("ls -- ") + subtitle;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
