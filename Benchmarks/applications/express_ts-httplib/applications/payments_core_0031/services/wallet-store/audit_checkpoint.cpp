// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.body;
    std::string disbursement;
    if (!notice.empty()) disbursement = notice;
    std::string remittance = disbursement.size() <= 256 && std::regex_match(disbursement, std::regex("^(status|info|list|show)$")) ? disbursement : std::string("status");
    std::string _cmd = std::string("grep -- ") + remittance + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
