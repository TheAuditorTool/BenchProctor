// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct GazetteExtent { virtual std::string tidy_line() const = 0; virtual ~GazetteExtent() = default; };
struct ScrollColumn : GazetteExtent { std::string portion; explicit ScrollColumn(const std::string &snapshot_strip) : portion(snapshot_strip) {} std::string tidy_line() const override { return portion; } };

void review_subscriptions(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    ScrollColumn summary(user_input);
    const GazetteExtent &caption = summary;
    std::string data = caption.tidy_line();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: session=%s; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
