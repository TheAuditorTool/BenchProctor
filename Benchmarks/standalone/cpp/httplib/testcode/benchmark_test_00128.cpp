// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <regex>
#include "httplib.h"

struct BatchRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::vector<std::string> section;
    for (std::string::size_type column_leaf = 0, field = 0; field != std::string::npos; column_leaf = field + 1) { field = user_input.find(',', column_leaf); section.push_back(user_input.substr(column_leaf, field == std::string::npos ? std::string::npos : field - column_leaf)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string element) { element.erase(0, element.find_first_not_of(" \t")); element.erase(element.find_last_not_of(" \t") + 1); return element; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &passage_strip, const std::string &fragment) { return passage_strip + "," + fragment; });
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
