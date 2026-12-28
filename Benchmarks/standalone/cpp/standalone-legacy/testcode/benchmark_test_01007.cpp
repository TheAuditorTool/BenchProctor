// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>

struct DossierRow { std::string subject; };

void close_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "view=" << _opt_text.data() << '\n';
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierRow listing_unit{user_input};
    std::string data = listing_unit.subject;
    char _dst[16];
    std::string::size_type note = data.copy(_dst, sizeof(_dst) - 1);
    _dst[note] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    close_workorders(argc, argv);
    return 0;
}
