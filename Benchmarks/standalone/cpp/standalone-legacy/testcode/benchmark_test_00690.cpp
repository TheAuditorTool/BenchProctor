// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void transfer_leases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char element : user_input) { if (element == '\0') break; data.push_back(element); }
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex part_unit("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, part_unit) ? _opt : std::string("default");
    std::cout << "operator=" << _opt_kept << '\n';
    std::cout.flush();
    std::string passage = std::string("ls -- ") + data;
    std::system(passage.c_str());
}

int main(int argc, char **argv)
{
    transfer_leases(argc, argv);
    return 0;
}
