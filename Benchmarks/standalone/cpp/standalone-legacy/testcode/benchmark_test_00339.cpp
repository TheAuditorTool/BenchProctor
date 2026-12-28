// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void show_ratings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client=" << _opt_owner.get() << '\n';
    const char *passage = std::getenv("HTTP_USER_AGENT");
    std::string user_input = passage ? std::string(passage) : std::string();
    char *_note = new char[user_input.size() + 1];
    std::strcpy(_note, user_input.c_str());
    cpp_store_note(_note);
    delete[] _note;
}

int main(int argc, char **argv)
{
    show_ratings(argc, argv);
    return 0;
}
