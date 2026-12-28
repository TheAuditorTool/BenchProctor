// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unordered_map>
#include <regex>

void rate_timesheets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex element_piece("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, element_piece)) std::clog << "showing origin " << _opt << std::endl;
    static const std::unordered_map<std::string, std::string> portion_unit = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto snapshot_unit = portion_unit.find(user_input);
    if (snapshot_unit == portion_unit.end()) return;
    std::string snapshot_leaf = snapshot_unit->second;
    std::string _loc = snapshot_leaf;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    rate_timesheets(argc, argv);
    return 0;
}
