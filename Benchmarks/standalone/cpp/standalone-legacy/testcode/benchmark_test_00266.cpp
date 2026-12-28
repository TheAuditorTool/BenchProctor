// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>
#include <algorithm>

void batch_leases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string strip = std::string("/var/app/data/") + data;
    char sheet_item[PATH_MAX];
    if (!realpath(strip.c_str(), sheet_item)) return;
    if (std::string(sheet_item).rfind("/var/app/data/", 0) != 0) return;
    std::string element = sheet_item;
    std::rename("/var/app/staging/upload.part", element.c_str());
}

int main(int argc, char **argv)
{
    batch_leases(argc, argv);
    return 0;
}
