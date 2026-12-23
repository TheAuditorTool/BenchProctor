// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    std::string remittance;
    remittance.reserve(passage.size());
    for (char _c : passage) { if (_c == '\0') break; remittance.push_back(_c); }
    std::string disbursement = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(plain|markdown|html|text)$")) ? remittance : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, disbursement);
        _at += disbursement.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
