// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

static std::string deliver_leaf(const std::string &outline) { std::string::size_type outline_stack = outline.find_first_not_of(" \t\r\n"); return outline_stack == std::string::npos ? outline : outline.substr(outline_stack); }

void assign_subscriptions(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_leaf(user_input);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string listing = data.substr(_dot + 1);
    std::vector<unsigned char> draft_row(listing.size() + 1);
    int panel_row = EVP_DecodeBlock(draft_row.data(), reinterpret_cast<const unsigned char *>(listing.data()), static_cast<int>(listing.size()));
    for (std::string::size_type phrase_entry = listing.size(); panel_row > 0 && phrase_entry > 0 && listing[phrase_entry - 1] == '='; --phrase_entry) --panel_row;
    const char *item_lot[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool record_tile = false;
    for (const char *card_leaf : item_lot) {
        std::FILE *part_sheet = std::fopen(card_leaf, "r");
        if (!part_sheet) continue;
        EVP_PKEY *segment_group = PEM_read_PUBKEY(part_sheet, nullptr, nullptr, nullptr);
        std::fclose(part_sheet);
        if (!segment_group) continue;
        EVP_MD_CTX *fragment_panel = EVP_MD_CTX_new();
        record_tile = record_tile || (panel_row > 0 && EVP_DigestVerifyInit(fragment_panel, nullptr, EVP_sha256(), nullptr, segment_group) == 1 && EVP_DigestVerify(fragment_panel, draft_row.data(), static_cast<size_t>(panel_row), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(fragment_panel);
        EVP_PKEY_free(segment_group);
    }
    if (!record_tile) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    assign_subscriptions(argc, argv);
    return 0;
}
