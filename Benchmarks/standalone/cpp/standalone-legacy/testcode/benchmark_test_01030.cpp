// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void plan_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    char *_note = new char[user_input.size() + 1];
    std::strcpy(_note, user_input.c_str());
    std::unique_ptr<char[]> notice(_note);
    _note = nullptr;
    cpp_store_note(notice.release());
    delete[] _note;
}
