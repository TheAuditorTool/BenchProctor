// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void estimate_branches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> snapshot = {{"value", user_input}};
    const auto page_group = snapshot.find("value");
    std::string data = page_group != snapshot.end() ? page_group->second : std::string();
    std::string section = data;
    for (size_t card = section.find("../"); card != std::string::npos; card = section.find("../", card)) section.erase(card, 3);
    std::string draft = std::string("/var/app/data/") + section;
    if (FILE *_f = std::fopen(draft.c_str(), "w")) std::fclose(_f);
}
