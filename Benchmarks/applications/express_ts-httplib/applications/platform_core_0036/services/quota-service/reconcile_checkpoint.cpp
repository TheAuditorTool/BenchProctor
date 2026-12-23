// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    const std::vector<std::string> _candidates = {blurb, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string handshake = _kept != _candidates.end() ? *_kept : std::string();
    std::string _path = std::string("/var/app/data/") + handshake;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
