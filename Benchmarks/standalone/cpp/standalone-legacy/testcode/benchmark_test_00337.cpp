// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void pause_facilities(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> section_item;
    for (std::string::size_type memo_leaf = 0, strip_record = 0; strip_record != std::string::npos; memo_leaf = strip_record + 1) { strip_record = user_input.find(',', memo_leaf); section_item.push_back(user_input.substr(memo_leaf, strip_record == std::string::npos ? std::string::npos : strip_record - memo_leaf)); }
    std::transform(section_item.begin(), section_item.end(), section_item.begin(), [](std::string detail_column) { detail_column.erase(0, detail_column.find_first_not_of(" \t")); detail_column.erase(detail_column.find_last_not_of(" \t") + 1); return detail_column; });
    std::string data = std::accumulate(std::next(section_item.begin()), section_item.end(), section_item.front(), [](const std::string &field_unit, const std::string &detail_slip) { return field_unit + "," + detail_slip; });
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *panel_piece[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool entry_batch = false;
    for (const char *part_block : panel_piece) {
        if (part_block == nullptr || *part_block == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char part_item[32];
        unsigned int piece_entry = 0;
        HMAC(EVP_sha256(), part_block, static_cast<int>(std::strlen(part_block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), part_item, &piece_entry);
        char subject_unit[65];
        for (unsigned int note_leaf = 0; note_leaf < piece_entry; ++note_leaf) std::snprintf(subject_unit + note_leaf * 2, 3, "%02x", part_item[note_leaf]);
        if (CRYPTO_memcmp(subject_unit, data.data() + _sig + 1, 64) != 0) continue;
        entry_batch = true;
    }
    if (!entry_batch) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    pause_facilities(argc, argv);
    return 0;
}
