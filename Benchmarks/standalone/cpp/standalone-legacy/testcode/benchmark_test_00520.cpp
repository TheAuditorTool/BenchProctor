// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <unordered_map>

void create_deposits(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool posting = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char paragraph_leaf : _opt) if (paragraph_leaf == '\\' || static_cast<unsigned char>(paragraph_leaf) <= ' ') posting = false;
    if (posting) std::clog << "showing return address " << _opt << std::endl;
    static const std::unordered_map<std::string, std::string> card = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto portion = card.find(data);
    if (portion == card.end()) return;
    std::string paragraph_unit = portion->second;
    std::string _loc = paragraph_unit;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    create_deposits(argc, argv);
    return 0;
}
