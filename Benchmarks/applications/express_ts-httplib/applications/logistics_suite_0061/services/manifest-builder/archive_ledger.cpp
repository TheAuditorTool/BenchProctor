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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void archive_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Accept");
    std::string parcel = cpp_own(subject);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (parcel.size() > 256 || !std::regex_match(parcel, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string consignment = parcel;
    std::string _cmd = std::string("ls -- ") + consignment;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
