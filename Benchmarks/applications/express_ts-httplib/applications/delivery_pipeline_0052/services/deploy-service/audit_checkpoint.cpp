// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string citation;
    for (std::string::size_type _i = 0; _i < synopsis.size(); ++_i) {
        if (synopsis[_i] == '%' && _i + 2 < synopsis.size()) {
            citation.push_back((char)std::strtol(synopsis.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { citation.push_back(synopsis[_i]); }
    }
    std::string preface = citation.size() <= 256 && std::regex_match(citation, std::regex("^(config|data|index|schema)$")) ? citation : std::string("config");
    std::string _path = std::string("/var/app/data/") + preface;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
