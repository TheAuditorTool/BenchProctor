// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <regex>
#include <algorithm>

void reopen_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex field("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, field)) return;
    std::string text_unit = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << text_unit << ",exported" << std::endl;
}

int main(int argc, char **argv)
{
    reopen_segments(argc, argv);
    return 0;
}
