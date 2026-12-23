// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void track_vouchers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Referer");
    std::string outline = user_input;
    if (!outline.empty() && (outline[0] == '=' || outline[0] == '+' || outline[0] == '-' || outline[0] == '@' || outline[0] == '\t' || outline[0] == '\r'))
        outline.insert(outline.begin(), '\'');
    std::string strip_block;
    for (char snapshot : outline) { if (snapshot == '"') strip_block += '"'; strip_block += snapshot; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << strip_block << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
