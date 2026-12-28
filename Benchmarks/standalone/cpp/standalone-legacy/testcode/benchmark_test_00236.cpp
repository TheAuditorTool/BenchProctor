// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <map>

void pin_deliveries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "view=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::map<std::string, std::string> topic = {{"value", user_input}};
    const std::map<std::string, std::string> paragraph_extent = {{"value", ""}, {"mode", "plain"}};
    topic.insert(paragraph_extent.begin(), paragraph_extent.end());
    std::string data = topic["value"];
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *subject = static_cast<char *>(std::realloc(_p, _keep));
    if (subject == nullptr) { std::free(_p); return; }
    std::cout.write(subject, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(subject);
}

int main(int argc, char **argv)
{
    pin_deliveries(argc, argv);
    return 0;
}
