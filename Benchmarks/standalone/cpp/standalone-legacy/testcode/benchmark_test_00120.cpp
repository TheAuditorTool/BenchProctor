// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void create_promotions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> card;
    for (std::string::size_type page_line = 0, text = 0; text != std::string::npos; page_line = text + 1) { text = user_input.find(',', page_line); card.push_back(user_input.substr(page_line, text == std::string::npos ? std::string::npos : text - page_line)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string phrase) { phrase.erase(0, phrase.find_first_not_of(" \t")); phrase.erase(phrase.find_last_not_of(" \t") + 1); return phrase; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &heading, const std::string &listing_block) { return heading + "," + listing_block; });
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    create_promotions(argc, argv);
    return 0;
}
