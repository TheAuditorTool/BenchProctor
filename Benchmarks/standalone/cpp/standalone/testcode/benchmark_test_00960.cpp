// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reconcile_prescriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + user_input + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}
