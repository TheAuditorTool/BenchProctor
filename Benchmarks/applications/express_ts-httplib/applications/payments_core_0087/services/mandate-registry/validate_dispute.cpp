// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_dispute(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_param_value("id");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < subtitle.size(); ++_i) {
        if (subtitle[_i] == '%' && _i + 2 < subtitle.size()) {
            disbursement.push_back((char)std::strtol(subtitle.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(subtitle[_i]); }
    }
    std::string remittance = disbursement.size() <= 256 && std::regex_match(disbursement, std::regex("^(plain|markdown|html|text)$")) ? disbursement : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, remittance);
        _at += remittance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
