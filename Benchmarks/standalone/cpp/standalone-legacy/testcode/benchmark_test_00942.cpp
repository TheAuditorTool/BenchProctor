// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void price_tasks(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type passage = 1048576;
    auto field_page = [passage](const std::string &section) { return section.size() > passage ? section.substr(0, passage) : section; };
    std::string data = field_page(user_input);
    std::string snapshot = data;
    for (size_t memo = snapshot.find("../"); memo != std::string::npos; memo = snapshot.find("../", memo)) snapshot.erase(memo, 3);
    std::string element_lot = std::string("/var/app/data/") + snapshot;
    std::remove(element_lot.c_str());
}
