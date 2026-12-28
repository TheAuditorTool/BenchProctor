// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.body;
    std::string voucher = !wording.empty() ? wording : std::string();
    std::string backorder = std::string("/var/app/data/") + std::filesystem::path(voucher).filename().string();
    res.set_file_content(backorder);
}
