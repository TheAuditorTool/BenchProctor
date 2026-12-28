// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void show_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> panel;
    for (std::string::size_type card_group = 0, section = 0; section != std::string::npos; card_group = section + 1) { section = user_input.find(',', card_group); panel.push_back(user_input.substr(card_group, section == std::string::npos ? std::string::npos : section - card_group)); }
    std::transform(panel.begin(), panel.end(), panel.begin(), [](std::string excerpt) { excerpt.erase(0, excerpt.find_first_not_of(" \t")); excerpt.erase(excerpt.find_last_not_of(" \t") + 1); return excerpt; });
    std::string data = std::accumulate(std::next(panel.begin()), panel.end(), panel.front(), [](const std::string &record, const std::string &_b) { return record + "," + _b; });
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
}

int main(int argc, char **argv)
{
    show_milestones(argc, argv);
    return 0;
}
