// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void create_claims(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *strip[] = { "summary.html", "detail.html", "print.html" };
    std::string part_leaf = "summary.html";
    for (const char *element : strip) if (_opt == element) { part_leaf = element; break; }
    std::cout << "locale: " << part_leaf << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char sample : user_input) { if (sample == '\0') break; data.push_back(sample); }
    std::string excerpt = std::string("/var/app/data/") + data;
    std::ifstream _in(excerpt);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    create_claims(argc, argv);
    return 0;
}
