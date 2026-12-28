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

void render_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.form.get_file("upload").content;
    std::string dunning = !citation.empty() ? citation : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string remittance = dunning.size() <= 256 && std::regex_match(dunning, _re) ? dunning : std::string("default");
    std::string _script = std::string("getent hosts -- ") + remittance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
