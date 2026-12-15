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

void archive_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.form.get_file("upload").content;
    std::string blurb = std::string("/var/app/data/") + std::filesystem::path(headline).filename().string();
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", blurb, _ec);
    res.set_content("ok", "text/plain");
}
