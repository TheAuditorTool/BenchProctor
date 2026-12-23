// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Tag", "", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string remittance = _bounded(remark);
    std::string disbursement = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(status|info|list|show)$")) ? remittance : std::string("status");
    std::string _cmd = std::string("ls -- ") + disbursement;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
