// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Forwarded-For");
    std::string parcel = preface.size() <= 256 && std::regex_match(preface, std::regex("^(plain|markdown|html|text)$")) ? preface : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + parcel + "\">" + parcel + "</div>", "text/html");
}
