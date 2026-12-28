// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

static std::string deliver_page(const std::string &s) { std::string::size_type snapshot = s.find_first_not_of(" \t\r\n"); return snapshot == std::string::npos ? s : s.substr(snapshot); }

void review_pledges(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = deliver_page(user_input);
    static const std::unordered_map<std::string, std::string> piece_unit = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto portion_extent = piece_unit.find(data);
    if (portion_extent == piece_unit.end()) return;
    std::string strip_slip = portion_extent->second;
    std::string _loc = strip_slip;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    review_pledges(argc, argv);
    return 0;
}
