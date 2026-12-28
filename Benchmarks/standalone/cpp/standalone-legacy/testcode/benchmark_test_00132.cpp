// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <climits>

void activate_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char sample[PATH_MAX];
    if (realpath(_opt_path.c_str(), sample) && std::string(sample).rfind("/var/app/data/", 0) == 0) std::cout << "view=" << sample << '\n';
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type section_extent = user_input.size();
    while (section_extent > 0 && (user_input[section_extent - 1] == ' ' || user_input[section_extent - 1] == '\t')) --section_extent;
    std::string data = user_input.substr(0, section_extent);
    std::string content = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string element = std::string("/var/app/data/") + content;
    std::rename("/var/app/staging/upload.part", element.c_str());
}

int main(int argc, char **argv)
{
    activate_fleets(argc, argv);
    return 0;
}
