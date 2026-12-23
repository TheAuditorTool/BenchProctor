// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include <map>
#include "httplib.h"

void reconcile_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.body;
    std::map<std::string, std::string> _options = {{"value", tagline}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string addendum = _options["value"];
    std::string _joined = std::string("/var/app/data/") + addendum;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dossier = _resolved;
    std::remove(dossier.c_str());
    res.set_content("ok", "text/plain");
}
