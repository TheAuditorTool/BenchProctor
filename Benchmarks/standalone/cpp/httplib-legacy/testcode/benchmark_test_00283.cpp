// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <climits>
#include "httplib.h"

void rate_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char snapshot[PATH_MAX];
    if (realpath(_opt_path.c_str(), snapshot) && std::string(snapshot).rfind("/var/app/data/", 0) == 0) std::cout << "showing client " << snapshot << std::endl;
    std::string quote_entry = std::string("/var/app/data/") + data;
    char section[PATH_MAX];
    if (!realpath(quote_entry.c_str(), section)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(section).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subject = section;
    res.set_file_content(subject);
}
