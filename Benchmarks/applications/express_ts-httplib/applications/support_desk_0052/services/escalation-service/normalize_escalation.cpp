// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_escalation(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("Cookie");
    std::string inquiry = blurb;
    inquiry.erase(std::remove(inquiry.begin(), inquiry.end(), '\0'), inquiry.end());
    std::string grievance = (inquiry == "/bin/echo" || inquiry == "/bin/cat") ? inquiry : std::string("/bin/echo");
    std::string _script = grievance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
