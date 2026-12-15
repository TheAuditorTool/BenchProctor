// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.form.get_file("upload").content;
    std::string handshake;
    if (!subtitle.empty()) handshake = subtitle;
    std::string _path = std::string("/var/app/data/") + handshake;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
