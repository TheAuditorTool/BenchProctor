// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct BundleBlock { virtual std::string tidy_page() const = 0; virtual ~BundleBlock() = default; };
struct ScrollField : BundleBlock { std::string row; explicit ScrollField(const std::string &s) : row(s) {} std::string tidy_page() const override { return row; } };

void price_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    ScrollField notice_leaf(user_input);
    const BundleBlock &field = notice_leaf;
    std::string data = field.tidy_page();
    unsigned char _digest[64];
    unsigned int block = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &block, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    price_terms(argc, argv);
    return 0;
}
