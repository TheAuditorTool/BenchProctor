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

void format_record(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.body;
    std::string byline = caption;
    byline.erase(std::remove(byline.begin(), byline.end(), '\0'), byline.end());
    std::string addendum = (byline == "/bin/echo" || byline == "/bin/cat") ? byline : std::string("/bin/echo");
    std::string _script = addendum + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
