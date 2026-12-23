// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("Referer");
    std::string handshake = summary;
    handshake.erase(std::remove(handshake.begin(), handshake.end(), '\0'), handshake.end());
    std::string _script = std::string("getent hosts -- ") + handshake + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
