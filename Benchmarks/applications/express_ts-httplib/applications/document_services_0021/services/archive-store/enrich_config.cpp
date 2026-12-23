// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_config(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Forwarded-For");
    std::string dossier;
    if (!note.empty()) dossier = note;
    std::string addendum = dossier.size() <= 256 && std::regex_match(dossier, std::regex("^(plain|markdown|html|text)$")) ? dossier : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, addendum);
        _at += addendum.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
