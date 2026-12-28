// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Forwarded-Host");
    std::string blurb = (passage == "/bin/echo" || passage == "/bin/cat") ? passage : std::string("/bin/echo");
    std::string _script = blurb + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
