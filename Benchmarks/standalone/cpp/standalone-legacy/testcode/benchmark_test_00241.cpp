// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unordered_map>

void settle_badges(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool portion = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char clause_page : _opt) if (clause_page == '\\' || static_cast<unsigned char>(clause_page) <= ' ') portion = false;
    if (portion) std::clog << "return address=" << _opt << '\n';
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *phrase = std::getenv("APP_REQUEST_VALUE");
    std::string data = phrase ? phrase : "";
    static const std::unordered_map<std::string, std::string> card = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto heading = card.find(data);
    if (heading == card.end()) return;
    std::string sheet_block = heading->second;
    std::string _loc = sheet_block;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    settle_badges(argc, argv);
    return 0;
}
