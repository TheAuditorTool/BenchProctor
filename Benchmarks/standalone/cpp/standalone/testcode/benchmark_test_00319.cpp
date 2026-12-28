// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void close_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int sentence_page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sentence_page > 0 ? static_cast<std::string::size_type>(sentence_page) : 0, '\0');
    if (sentence_page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string item = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "view=" << item << '\n';
    static const std::regex content("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, content)) return;
    std::string piece = data;
    std::cout.flush();
    std::string summary_panel = std::string("getent passwd -- ") + piece;
    execl("/bin/sh", "sh", "-c", summary_panel.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    close_tasks(argc, argv);
    return 0;
}
