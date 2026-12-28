// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct DossierLeaf { virtual std::string settle_entry() const = 0; virtual ~DossierLeaf() = default; };
struct BulletinLeaf : DossierLeaf { std::string sample; explicit BulletinLeaf(const std::string &subject_panel) : sample(subject_panel) {} std::string settle_entry() const override { return sample; } };

void notify_badges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinLeaf quote(user_input);
    const DossierLeaf &entry = quote;
    std::string data = entry.settle_entry();
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    notify_badges(argc, argv);
    return 0;
}
