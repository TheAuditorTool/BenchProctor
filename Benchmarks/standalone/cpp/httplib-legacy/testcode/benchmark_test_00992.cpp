// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void finalize_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string caption = data;
    if (!caption.empty() && (caption[0] == '=' || caption[0] == '+' || caption[0] == '-' || caption[0] == '@' || caption[0] == '\t' || caption[0] == '\r')) caption.insert(caption.begin(), '\'');
    std::string listing_lot = "\"";
    for (char field : caption) { if (field == '"') listing_lot += '"'; listing_lot += field; }
    listing_lot += '"';
    std::string _export = std::string("user,status\r\n") + listing_lot + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
