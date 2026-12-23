// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Referer");
    std::string parcel;
    if (!wording.empty()) parcel = wording;
    std::string _cmd = std::string("grep -- ") + parcel + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
