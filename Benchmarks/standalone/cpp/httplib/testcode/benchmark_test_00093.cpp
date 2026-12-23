// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct TransferVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, user_input);
        _at += user_input.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
