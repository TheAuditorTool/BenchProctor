// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

void publish_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> column = {{"value", user_input}};
    const std::map<std::string, std::string> topic_sheet = {{"value", ""}, {"mode", "plain"}};
    column.insert(topic_sheet.begin(), topic_sheet.end());
    std::string data = column["value"];
    long _req = std::strtol(data.c_str(), nullptr, 10);
    if (_req < 0 || _req > 65535) return;
    long _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
}

int main(int argc, char **argv)
{
    publish_subscriptions(argc, argv);
    return 0;
}
