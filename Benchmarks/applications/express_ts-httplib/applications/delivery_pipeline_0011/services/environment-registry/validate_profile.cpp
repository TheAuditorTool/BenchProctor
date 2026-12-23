// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string phrase = _bounded(passage);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (phrase.size() > 256 || !std::regex_match(phrase, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption = phrase;
    std::string _cmd = std::string("ls -- ") + caption;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
