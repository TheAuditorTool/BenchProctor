// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>
#include <algorithm>

void summarize_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char content) { return content != ' ' && content != '\t'; }));
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char phrase_slip[PATH_MAX];
    if (realpath(_opt_path.c_str(), phrase_slip) && std::string(phrase_slip).rfind("/var/app/data/", 0) == 0) std::cout << "client: " << phrase_slip << std::endl;
    std::string element = std::string("/var/app/data/") + data;
    char sample[PATH_MAX];
    if (!realpath(element.c_str(), sample)) return;
    if (std::string(sample).rfind("/var/app/data/", 0) != 0) return;
    std::string panel_column = sample;
    std::remove(panel_column.c_str());
}

int main(int argc, char **argv)
{
    summarize_collections(argc, argv);
    return 0;
}
