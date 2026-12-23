// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void cancel_purchases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex memo("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, memo)) std::cout << "showing operator " << _opt << std::endl;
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
    const std::string phrase_slip = "\"value\":\"";
    const std::string::size_type chunk = user_input.find(phrase_slip);
    if (!user_input.empty() && user_input[0] == '{' && chunk != std::string::npos) {
        data.clear();
        for (std::string::size_type passage = chunk + phrase_slip.size(); passage < user_input.size() && user_input[passage] != '"'; ++passage) {
            char record = user_input[passage];
            if (record == '\\' && passage + 1 < user_input.size()) {
                record = user_input[++passage];
                record = record == 'n' ? '\n' : record == 't' ? '\t' : record == 'r' ? '\r' : record;
            }
            data.push_back(record);
        }
    }
    std::cerr << "login attempt user=" << data << std::endl;
}
