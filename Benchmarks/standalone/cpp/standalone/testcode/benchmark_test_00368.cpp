// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void reconcile_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int record = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(record > 0 ? static_cast<std::string::size_type>(record) : 0, '\0');
    if (record > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string element_group = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "view=" << element_group << '\n';
    std::cout.flush();
    std::string piece = std::string("getent passwd -- ") + data;
    execl("/bin/sh", "sh", "-c", piece.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    reconcile_portfolios(argc, argv);
    return 0;
}
