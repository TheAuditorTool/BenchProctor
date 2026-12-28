// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Accept");
    std::string grievance;
    if (!remark.empty()) grievance = remark;
    std::string _script = std::string("getent hosts -- ") + grievance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
