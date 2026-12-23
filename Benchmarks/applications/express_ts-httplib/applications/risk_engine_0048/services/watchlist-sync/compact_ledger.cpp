// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.body;
    std::string verdict;
    if (!memo.empty()) verdict = memo;
    std::string grievance;
    for (char _c : verdict) {
        if (_c == '&') grievance += "&amp;";
        else if (_c == '<') grievance += "&lt;";
        else if (_c == '>') grievance += "&gt;";
        else if (_c == '"') grievance += "&quot;";
        else if (_c == '\'') grievance += "&#39;";
        else grievance.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << grievance << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
