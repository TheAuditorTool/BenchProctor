// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_index(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("Authorization");
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string consignment(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&consignment[0], consignment.size() + 1, "%s", excerpt.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    std::string _path = std::string("/var/app/data/") + parcel;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
