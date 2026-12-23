// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <stdexcept>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("Authorization");
    std::string subject;
    try { subject = caption.substr(caption.find_first_not_of(" \t")); } catch (const std::out_of_range &) { subject.clear(); }
    std::string _path = std::string("/var/app/data/") + subject;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
