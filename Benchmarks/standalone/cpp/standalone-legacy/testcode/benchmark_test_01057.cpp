// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <pwd.h>
#include <map>

void hold_coupons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> panel = {{"value", user_input}};
    const auto panel_slip = panel.find("value");
    std::string data = panel_slip != panel.end() ? panel_slip->second : std::string();
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw != nullptr ? _pw->pw_dir : "/");
}

int main(int argc, char **argv)
{
    hold_coupons(argc, argv);
    return 0;
}
