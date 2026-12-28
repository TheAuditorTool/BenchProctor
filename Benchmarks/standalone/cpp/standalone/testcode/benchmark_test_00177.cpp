// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <unordered_map>

void archive_parcels(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> summary_page = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto content_batch = summary_page.find(data);
    if (content_batch == summary_page.end()) return;
    std::string remark_batch = content_batch->second;
    std::string _loc = remark_batch;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    archive_parcels(argc, argv);
    return 0;
}
