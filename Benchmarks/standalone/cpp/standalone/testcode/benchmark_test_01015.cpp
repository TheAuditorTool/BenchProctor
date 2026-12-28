// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void notify_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string item = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::cout.flush();
    FILE *topic_slip = popen(item.c_str(), "r");
    if (topic_slip) pclose(topic_slip);
}

int main(int argc, char **argv)
{
    notify_loans(argc, argv);
    return 0;
}
