// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

static std::string arrange_group(const std::string &column) { std::string::size_type part_extent = column.find_first_not_of(" \t\r\n"); return part_extent == std::string::npos ? column : column.substr(part_extent); }

void notify_partners(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = arrange_group(user_input);
    std::string record = data;
    for (size_t cell = record.find("../"); cell != std::string::npos; cell = record.find("../", cell)) record.erase(cell, 3);
    std::string title = std::string("/var/app/data/") + record;
    std::remove(title.c_str());
}

int main(int argc, char **argv)
{
    notify_partners(argc, argv);
    return 0;
}
