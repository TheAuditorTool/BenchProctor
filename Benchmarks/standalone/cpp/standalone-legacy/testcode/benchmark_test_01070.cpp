// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>

void reassign_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char passage[PATH_MAX];
    if (realpath(_opt_path.c_str(), passage) && std::string(passage).rfind("/var/app/data/", 0) == 0) std::cout << "view=" << passage << '\n';
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type column_record = user_input.size();
    while (column_record > 0 && (user_input[column_record - 1] == ' ' || user_input[column_record - 1] == '\t')) --column_record;
    std::string data = user_input.substr(0, column_record);
    std::string excerpt = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", excerpt.c_str());
}

int main(int argc, char **argv)
{
    reassign_listings(argc, argv);
    return 0;
}
