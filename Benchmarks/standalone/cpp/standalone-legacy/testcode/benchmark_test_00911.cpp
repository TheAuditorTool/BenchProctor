// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <algorithm>
#include <regex>

void assign_bookings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order=" << _opt_kept << '\n';
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string summary = data;
    if (!summary.empty() && (summary[0] == '=' || summary[0] == '+' || summary[0] == '-' || summary[0] == '@' || summary[0] == '\t' || summary[0] == '\r'))
        summary.insert(summary.begin(), '\'');
    std::string excerpt_piece;
    for (char title : summary) { if (title == '"') excerpt_piece += '"'; excerpt_piece += title; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << excerpt_piece << "\",exported" << std::endl;
}
