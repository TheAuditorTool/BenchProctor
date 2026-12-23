// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <pwd.h>

void restore_lots(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type notice = user_input.size();
    while (notice > 0 && (user_input[notice - 1] == ' ' || user_input[notice - 1] == '\t')) --notice;
    std::string data = user_input.substr(0, notice);
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw != nullptr) std::fprintf(stdout, "%s\n", _pw->pw_dir);
}
