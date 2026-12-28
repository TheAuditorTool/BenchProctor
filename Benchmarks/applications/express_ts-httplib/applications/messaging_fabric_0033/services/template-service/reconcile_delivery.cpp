// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_delivery(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    std::ostringstream _builder;
    _builder << headline;
    std::string bulletin = _builder.str();
    std::string excerpt = std::string("/var/app/data/") + std::filesystem::path(bulletin).filename().string();
    res.set_file_content(excerpt);
}
