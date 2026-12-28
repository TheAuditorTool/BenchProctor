// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct ScrollEntry { virtual std::string deliver_item() const = 0; virtual ~ScrollEntry() = default; };
struct ScrollStack : ScrollEntry { std::string field; explicit ScrollStack(const std::string &s) : field(s) {} std::string deliver_item() const override { return field; } };

void schedule_shifts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    ScrollStack portion_field(user_input);
    const ScrollEntry &paragraph = portion_field;
    std::string data = paragraph.deliver_item();
    unsigned char _digest[64];
    unsigned int record = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &record, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    schedule_shifts(argc, argv);
    return 0;
}
