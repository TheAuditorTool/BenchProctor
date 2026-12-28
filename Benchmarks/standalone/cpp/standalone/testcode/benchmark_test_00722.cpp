// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>

void submit_branches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *subject_item = std::getenv("CONTENT_LENGTH")) {
        long item = std::strtol(subject_item, nullptr, 10);
        if (item > 0 && item < 1048576) {
            user_input.resize((size_t)item);
            std::cin.read(&user_input[0], item);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    struct BinderStack { int id; std::vector<char> name; };
    BinderStack *_prof = new BinderStack{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    submit_branches(argc, argv);
    return 0;
}
