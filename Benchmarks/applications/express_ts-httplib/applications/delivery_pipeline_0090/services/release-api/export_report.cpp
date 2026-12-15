// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_report(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string transcript = remark;
    transcript.erase(transcript.begin(), std::find_if(transcript.begin(), transcript.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _path = std::string("/var/app/data/") + transcript;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
