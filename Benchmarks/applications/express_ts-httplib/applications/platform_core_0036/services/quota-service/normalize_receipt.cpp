// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    std::string handshake;
    if (!blurb.empty()) handshake = blurb;
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _path = std::string("/var/app/data/") + persona;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
