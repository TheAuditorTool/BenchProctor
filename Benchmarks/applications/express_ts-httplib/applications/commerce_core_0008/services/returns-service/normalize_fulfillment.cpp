// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_fulfillment(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.form.get_file("upload").content;
    std::string voucher;
    voucher.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; voucher.push_back(_c); }
    std::string backorder = voucher.size() <= 256 && std::regex_match(voucher, std::regex("^(config|data|index|schema)$")) ? voucher : std::string("config");
    std::string _path = std::string("/var/app/data/") + backorder;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
