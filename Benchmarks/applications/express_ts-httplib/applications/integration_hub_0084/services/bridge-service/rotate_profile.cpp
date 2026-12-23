// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.form.get_file("upload").filename;
    std::string handshake = !remark.empty() ? remark : std::string();
    std::string _path = std::string("/var/app/data/") + handshake;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}
