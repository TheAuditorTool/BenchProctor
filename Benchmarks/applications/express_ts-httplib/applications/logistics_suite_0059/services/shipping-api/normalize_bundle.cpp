// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("tags", 0);
    std::string consignment;
    consignment.reserve(phrase.size());
    for (char _c : phrase) { if (_c == '\0') break; consignment.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + parcel + "\">" + parcel + "</div>", "text/html");
}
