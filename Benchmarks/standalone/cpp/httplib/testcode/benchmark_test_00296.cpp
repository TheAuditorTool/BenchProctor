// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void duplicate_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> element;
    for (std::string::size_type clause_card = 0, fragment = 0; fragment != std::string::npos; clause_card = fragment + 1) { fragment = user_input.find(',', clause_card); element.push_back(user_input.substr(clause_card, fragment == std::string::npos ? std::string::npos : fragment - clause_card)); }
    std::transform(element.begin(), element.end(), element.begin(), [](std::string listing_line) { listing_line.erase(0, listing_line.find_first_not_of(" \t")); listing_line.erase(listing_line.find_last_not_of(" \t") + 1); return listing_line; });
    std::string data = std::accumulate(std::next(element.begin()), element.end(), element.front(), [](const std::string &text_stack, const std::string &block_field) { return text_stack + "," + block_field; });
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string heading_column = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + heading_column + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
