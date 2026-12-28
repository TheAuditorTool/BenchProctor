// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <map>
#include "httplib.h"

void detail_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string part = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", part.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
