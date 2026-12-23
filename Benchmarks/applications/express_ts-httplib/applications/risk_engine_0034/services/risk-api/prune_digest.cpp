// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("id");
    std::string verdict = paragraph;
    verdict.erase(verdict.begin(), std::find_if(verdict.begin(), verdict.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _path = std::string("/var/app/data/") + verdict;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
