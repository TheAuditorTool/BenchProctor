// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void compact_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Referer");
    std::string montage;
    try { montage = subject.substr(subject.find_first_not_of(" \t")); } catch (const std::out_of_range &) { montage.clear(); }
    std::string _joined = std::string("/var/app/data/") + montage;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string rendition = _resolved;
    std::error_code _ec;
    std::filesystem::copy_file(rendition, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
