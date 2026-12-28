// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <climits>
#include "httplib.h"

struct TransferLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferLeadsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char sentence[PATH_MAX];
    if (realpath(_opt_path.c_str(), sentence) && std::string(sentence).rfind("/var/app/data/", 0) == 0) std::cout << "showing client " << sentence << std::endl;
    std::string sample_group = std::string("/var/app/data/") + data;
    res.set_file_content(sample_group);
}
