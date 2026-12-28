// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    std::string byline;
    try { byline = preface.substr(preface.find_first_not_of(" \t")); } catch (const std::out_of_range &) { byline.clear(); }
    std::string _path = std::string("/var/app/data/") + byline;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
