// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

static std::string condense_page(const std::string &s) { std::string::size_type portion = s.find_first_not_of(" \t\r\n"); return portion == std::string::npos ? s : s.substr(portion); }

void rank_programs(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool cell_panel = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char item : _opt) if (item == '\\' || static_cast<unsigned char>(item) <= ' ') cell_panel = false;
    if (cell_panel) std::clog << "return address: " << _opt << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = condense_page(user_input);
    static const std::unordered_map<std::string, std::string> part = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto slot = part.find(data);
    if (slot == part.end()) return;
    std::string snapshot_batch = slot->second;
    std::string _loc = snapshot_batch;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}
