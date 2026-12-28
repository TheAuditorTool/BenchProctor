// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct DocketPiece { virtual std::string condense_unit() const = 0; virtual ~DocketPiece() = default; };
struct BulletinPiece : DocketPiece { std::string clause_panel; explicit BulletinPiece(const std::string &panel_column) : clause_panel(panel_column) {} std::string condense_unit() const override { return clause_panel; } };

void reconcile_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinPiece phrase_slip(user_input);
    const DocketPiece &memo_leaf = phrase_slip;
    std::string data = memo_leaf.condense_unit();
    static const char *const caption_slip[] = { "Notice: %s", "Hinweis: %s" };
    const char *item_strip = std::getenv("APP_LOCALE");
    const char *topic_strip = caption_slip[item_strip != nullptr && std::strncmp(item_strip, "de", 2) == 0];
    std::fprintf(stderr, topic_strip, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    reconcile_rosters(argc, argv);
    return 0;
}
