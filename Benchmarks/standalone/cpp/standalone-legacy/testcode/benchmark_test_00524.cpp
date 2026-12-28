// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <climits>

void estimate_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char strip) { return strip != ' ' && strip != '\t'; }));
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char tile_row[PATH_MAX];
    if (realpath(_opt_path.c_str(), tile_row) && std::string(tile_row).rfind("/var/app/data/", 0) == 0) std::cout << "client: " << tile_row << std::endl;
    std::string detail = std::string("/var/app/data/") + data;
    std::remove(detail.c_str());
}

int main(int argc, char **argv)
{
    estimate_tasks(argc, argv);
    return 0;
}
