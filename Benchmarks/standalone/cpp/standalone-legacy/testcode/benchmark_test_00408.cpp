// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void detail_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int summary = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(summary > 0 ? static_cast<std::string::size_type>(summary) : 0, '\0');
    if (summary > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + data + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}
