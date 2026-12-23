// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <pwd.h>

void approve_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type caption = 0; caption < user_input.size(); ++caption) {
        if (user_input[caption] == '%' && caption + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(caption + 1, 2).c_str(), nullptr, 16));
            caption += 2;
        } else { data.push_back(user_input[caption]); }
    }
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
}
