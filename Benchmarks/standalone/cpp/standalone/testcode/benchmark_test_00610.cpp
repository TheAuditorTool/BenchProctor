// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <syslog.h>

struct Payload { std::string value; };

void archive_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    Payload _pd{user_input};
    std::string data = _pd.value;
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    archive_addresses(argc, argv);
    return 0;
}
