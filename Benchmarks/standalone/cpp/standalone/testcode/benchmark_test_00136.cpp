// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void tally_balances(int, char **)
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
    std::string data = user_input;
    const std::string item_lot = "\"value\":\"";
    const std::string::size_type panel_card = user_input.find(item_lot);
    if (!user_input.empty() && user_input[0] == '{' && panel_card != std::string::npos) {
        data.clear();
        for (std::string::size_type page_item = panel_card + item_lot.size(); page_item < user_input.size() && user_input[page_item] != '"'; ++page_item) {
            char posting_leaf = user_input[page_item];
            if (posting_leaf == '\\' && page_item + 1 < user_input.size()) {
                posting_leaf = user_input[++page_item];
                posting_leaf = posting_leaf == 'n' ? '\n' : posting_leaf == 't' ? '\t' : posting_leaf == 'r' ? '\r' : posting_leaf;
            }
            data.push_back(posting_leaf);
        }
    }
    std::string panel_group = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + panel_group + "\">" + panel_group + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    tally_balances(argc, argv);
    return 0;
}
