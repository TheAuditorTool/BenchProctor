// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_config(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Forwarded-For");
    std::string persona = !subtitle.empty() ? subtitle : std::string();
    std::string _path = std::string("/var/app/data/") + persona;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
