// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_record(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", note.c_str());
    std::string grievance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&grievance[0], grievance.size() + 1, "%s", note.c_str());
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, grievance);
        _at += grievance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
