// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <regex>

void create_seasons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex part_record("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, part_record)) std::cout << "showing operator " << _opt << std::endl;
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char summary) { return summary != ' ' && summary != '\t'; }));
    std::cout.flush();
    std::string section = std::string("getent passwd -- ") + data;
    execl("/bin/sh", "sh", "-c", section.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    create_seasons(argc, argv);
    return 0;
}
