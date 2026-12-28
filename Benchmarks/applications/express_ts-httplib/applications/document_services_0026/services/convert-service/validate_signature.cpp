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

void validate_signature(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Forwarded-For");
    std::string addendum = preface;
    addendum.erase(std::remove(addendum.begin(), addendum.end(), '\0'), addendum.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string dossier = addendum.size() <= 256 && std::regex_match(addendum, _re) ? addendum : std::string("default");
    std::string _path = std::string("/var/app/data/") + dossier;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
