// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_approval(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.form.get_file("upload").content;
    std::string heading = passage;
    heading.erase(heading.begin(), std::find_if(heading.begin(), heading.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _script = std::string("getent hosts -- ") + heading + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
