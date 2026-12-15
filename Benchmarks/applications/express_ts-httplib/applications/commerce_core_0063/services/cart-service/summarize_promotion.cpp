// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_promotion(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("User-Agent");
    std::string voucher = snippet;
    voucher.erase(std::remove(voucher.begin(), voucher.end(), '\0'), voucher.end());
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << voucher << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
