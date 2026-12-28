// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void create_courses(int, char **)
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
    std::string data = user_input;
    const std::string remark = "\"value\":\"";
    const std::string::size_type draft_slip = user_input.find(remark);
    if (!user_input.empty() && user_input[0] == '{' && draft_slip != std::string::npos) {
        data.clear();
        for (std::string::size_type element = draft_slip + remark.size(); element < user_input.size() && user_input[element] != '"'; ++element) {
            char passage = user_input[element];
            if (passage == '\\' && element + 1 < user_input.size()) {
                passage = user_input[++element];
                passage = passage == 'n' ? '\n' : passage == 't' ? '\t' : passage == 'r' ? '\r' : passage;
            }
            data.push_back(passage);
        }
    }
    std::string extent = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::cout.flush();
    execl("/bin/sh", "sh", "-c", extent.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    create_courses(argc, argv);
    return 0;
}
