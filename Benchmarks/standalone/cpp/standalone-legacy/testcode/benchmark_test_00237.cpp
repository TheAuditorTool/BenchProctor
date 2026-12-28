// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void split_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char extent : user_input) { if (extent == '\0') break; data.push_back(extent); }
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex strip_part("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, strip_part) ? _opt : std::string("default");
    std::cout << "operator=" << _opt_kept << '\n';
    std::cout.flush();
    const char *element[] = { "/bin/echo", data.c_str(), nullptr };
    execv("/bin/echo", const_cast<char *const *>(element));
}

int main(int argc, char **argv)
{
    split_invoices(argc, argv);
    return 0;
}
