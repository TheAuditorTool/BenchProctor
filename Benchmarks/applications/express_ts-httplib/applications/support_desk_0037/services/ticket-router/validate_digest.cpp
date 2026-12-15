// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_digest(const httplib::Request &, httplib::Response &res)
{
    const char *tagline_env = std::getenv("SUPPORT_INPUT_0037");
    std::string tagline = tagline_env ? std::string(tagline_env) : std::string();
    std::string inquiry = !tagline.empty() ? tagline : std::string();
    std::string grievance = (inquiry == "/bin/echo" || inquiry == "/bin/cat") ? inquiry : std::string("/bin/echo");
    std::string _script = grievance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
