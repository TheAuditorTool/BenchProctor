// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void reserve_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int content = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(content > 0 ? static_cast<std::string::size_type>(content) : 0, '\0');
    if (content > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string sample_column = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::cout.flush();
    const char *summary[] = { sample_column.c_str(), nullptr };
    execv(sample_column.c_str(), const_cast<char *const *>(summary));
}

int main(int argc, char **argv)
{
    reserve_rosters(argc, argv);
    return 0;
}
