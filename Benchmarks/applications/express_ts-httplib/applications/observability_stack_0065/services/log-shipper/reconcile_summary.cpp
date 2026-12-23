// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.body;
    std::string gauge = heading;
    gauge.erase(gauge.begin(), std::find_if(gauge.begin(), gauge.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, _re) ? gauge : std::string("default");
    std::string _path = std::string("/var/app/data/") + cohort;
    res.set_file_content(_path);
}
