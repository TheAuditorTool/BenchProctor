// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_summary(const httplib::Request &, httplib::Response &res)
{
    const char *wording_env = std::getenv("DOCUMENTS_INPUT_0094");
    std::string wording = wording_env ? std::string(wording_env) : std::string();
    std::string addendum;
    if (!wording.empty()) addendum = wording;
    std::string dossier = addendum.size() <= 256 && std::regex_match(addendum, std::regex("^(status|info|list|show)$")) ? addendum : std::string("status");
    std::string _cmd = std::string("grep -- ") + dossier + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
