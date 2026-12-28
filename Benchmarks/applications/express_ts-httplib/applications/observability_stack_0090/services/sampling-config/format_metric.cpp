// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_metric(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.form.get_file("upload").content;
    std::string gauge = !memo.empty() ? memo : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, _re) ? gauge : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, cohort);
        _at += cohort.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
