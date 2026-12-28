// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void audit_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("Origin");
    std::map<std::string, std::string> _options = {{"value", blurb}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string voucher = _options["value"];
    std::string backorder = voucher.size() <= 256 && std::regex_match(voucher, std::regex("^(config|data|index|schema)$")) ? voucher : std::string("config");
    std::string _path = std::string("/var/app/data/") + backorder;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
