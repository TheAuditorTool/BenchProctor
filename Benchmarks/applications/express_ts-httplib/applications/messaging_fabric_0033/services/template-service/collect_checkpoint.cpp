// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    std::string excerpt = (headline == "/bin/echo" || headline == "/bin/cat") ? headline : std::string("/bin/echo");
    std::string _script = excerpt + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
