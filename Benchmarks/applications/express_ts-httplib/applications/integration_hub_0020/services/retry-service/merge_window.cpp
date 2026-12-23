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

struct Payload { std::string value; };

void merge_window(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    Payload _pd{note};
    std::string handshake = _pd.value;
    std::string subtitle = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(config|data|index|schema)$")) ? handshake : std::string("config");
    std::string _path = std::string("/var/app/data/") + subtitle;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
