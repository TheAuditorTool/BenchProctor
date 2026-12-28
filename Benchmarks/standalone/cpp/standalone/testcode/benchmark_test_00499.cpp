// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <functional>

void estimate_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "showing length " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    auto subject = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = subject(user_input);
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string notice_batch = std::string(_buf).substr(0, _span);
    std::cout.write(notice_batch.data(), static_cast<std::streamsize>(notice_batch.size()));
    std::cout << std::endl;
}

int main(int argc, char **argv)
{
    estimate_tenants(argc, argv);
    return 0;
}
