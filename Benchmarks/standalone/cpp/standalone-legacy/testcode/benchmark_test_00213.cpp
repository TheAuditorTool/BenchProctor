// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>

void reassign_rosters(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::map<std::string, std::string> passage = {{"value", user_input}};
    const std::map<std::string, std::string> remark_row = {{"value", ""}, {"mode", "plain"}};
    passage.insert(remark_row.begin(), remark_row.end());
    std::string data = passage["value"];
    std::string excerpt = std::string("/var/app/data/") + data;
    std::remove(excerpt.c_str());
}

int main(int argc, char **argv)
{
    reassign_rosters(argc, argv);
    return 0;
}
