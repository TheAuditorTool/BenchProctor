// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void transfer_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex snapshot("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string extent_row = data.size() <= 256 && std::regex_match(data, snapshot) ? data : std::string("default");
    std::string subject = std::string("/var/app/data/") + extent_row;
    if (FILE *_f = std::fopen(subject.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
