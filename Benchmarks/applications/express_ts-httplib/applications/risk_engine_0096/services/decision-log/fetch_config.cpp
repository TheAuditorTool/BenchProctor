// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_config(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.form.get_file("upload").content;
    std::string verdict = !snippet.empty() ? snippet : std::string();
    std::string grievance;
    for (char _c : verdict) {
        if (_c == '&') grievance += "&amp;";
        else if (_c == '<') grievance += "&lt;";
        else if (_c == '>') grievance += "&gt;";
        else if (_c == '"') grievance += "&quot;";
        else if (_c == '\'') grievance += "&#39;";
        else grievance.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + grievance + "\">" + grievance + "</div>", "text/html");
}
