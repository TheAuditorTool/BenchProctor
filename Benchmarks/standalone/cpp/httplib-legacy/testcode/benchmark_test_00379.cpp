// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <map>
#include "httplib.h"

void batch_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << arg << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
