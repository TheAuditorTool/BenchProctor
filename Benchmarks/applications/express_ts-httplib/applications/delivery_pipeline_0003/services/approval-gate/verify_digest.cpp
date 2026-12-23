// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.form.get_file("upload").content;
    std::string::size_type _trim_end = caption.size();
    while (_trim_end > 0 && (caption[_trim_end - 1] == ' ' || caption[_trim_end - 1] == '\t')) --_trim_end;
    std::string headline = caption.substr(0, _trim_end);
    std::string notice = headline.size() <= 256 && std::regex_match(headline, std::regex("^(config|data|index|schema)$")) ? headline : std::string("config");
    std::string _path = std::string("/var/app/data/") + notice;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
