// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <vector>

void confirm_ratings(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> card = {{"value", user_input}};
    const std::map<std::string, std::string> item_slip = {{"value", ""}, {"mode", "plain"}};
    card.insert(item_slip.begin(), item_slip.end());
    std::string data = card["value"];
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing sort order " << _opt_text << std::endl;
    const int note = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (note < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(note) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}
