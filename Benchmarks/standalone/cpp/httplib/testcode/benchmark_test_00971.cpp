// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <algorithm>
#include <climits>
#include "httplib.h"

struct TransferInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferInvoicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char clause[PATH_MAX];
    if (realpath(_opt_path.c_str(), clause) && std::string(clause).rfind("/var/app/data/", 0) == 0) std::cout << "locale: " << clause << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char caption_extent) { return caption_extent != ' ' && caption_extent != '\t'; }));
    std::string outline = std::string("/var/app/data/") + data;
    std::ifstream _in(outline);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
