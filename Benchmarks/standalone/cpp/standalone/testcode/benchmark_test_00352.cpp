// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void create_promotions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    std::unique_ptr<char[]> _owned(_note);
    _note = nullptr;
    cpp_store_note(_owned.release());
    delete[] _note;
}
