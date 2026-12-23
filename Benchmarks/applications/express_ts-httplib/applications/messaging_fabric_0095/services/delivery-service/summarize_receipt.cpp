// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.form.get_file("upload").filename;
    std::string bulletin = synopsis;
    bulletin.erase(bulletin.begin(), std::find_if(bulletin.begin(), bulletin.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string wording = std::string("/var/app/data/") + std::filesystem::path(bulletin).filename().string();
    std::remove(wording.c_str());
    res.set_content("ok", "text/plain");
}
