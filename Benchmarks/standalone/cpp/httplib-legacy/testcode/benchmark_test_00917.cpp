// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reconcile_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string _opt = req.get_param_value("sort");
    static const std::regex summary("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string chunk_entry = std::regex_replace(_opt.substr(0, 1024), summary, std::string("****"));
    std::cout << "sort order: " << chunk_entry << std::endl;
    std::cerr << "login attempt user=" << user_input << std::endl;
    res.set_content("ok", "text/plain");
}
