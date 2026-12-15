// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_rendition(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Referer");
    std::string montage;
    if (!remark.empty()) montage = remark;
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (montage.size() > 256 || !std::regex_match(montage, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string rendition = montage;
    std::string _cmd = std::string("ls -- ") + rendition;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
