// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_record(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("X-Forwarded-Host");
    std::string backorder;
    if (!paragraph.empty()) backorder = paragraph;
    std::string voucher = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(plain|markdown|html|text)$")) ? backorder : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, voucher);
        _at += voucher.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
