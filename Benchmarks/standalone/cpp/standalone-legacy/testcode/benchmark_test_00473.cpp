// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <map>
#include <vector>

struct ProfileRecord { int id; char name[16]; };

void activate_proposals(int, char **)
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
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "operator: " << _opt_text.data() << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    activate_proposals(argc, argv);
    return 0;
}
