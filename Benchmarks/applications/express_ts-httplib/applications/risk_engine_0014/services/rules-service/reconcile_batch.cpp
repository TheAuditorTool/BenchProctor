// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void reconcile_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.form.get_file("upload").content;
    std::map<std::string, std::string> _options = {{"value", summary}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string grievance = _options["value"];
    std::string verdict = std::string("/var/app/data/") + grievance.substr(grievance.find_last_of('/') + 1);
    std::ifstream _in(verdict);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
