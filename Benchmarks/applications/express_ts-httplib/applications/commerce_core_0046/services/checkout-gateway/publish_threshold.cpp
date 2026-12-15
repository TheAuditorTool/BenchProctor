// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("Referer");
    std::string voucher = transcript;
    voucher.erase(std::remove(voucher.begin(), voucher.end(), '\0'), voucher.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string backorder = voucher.size() <= 256 && std::regex_match(voucher, _re) ? voucher : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + backorder + "\">" + backorder + "</div>", "text/html");
}
