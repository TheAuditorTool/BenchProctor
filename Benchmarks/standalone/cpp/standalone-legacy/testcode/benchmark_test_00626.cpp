// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/pem.h>

void pause_prescriptions(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> quote;
    for (std::string::size_type draft_part = 0, field = 0; field != std::string::npos; draft_part = field + 1) { field = user_input.find(',', draft_part); quote.push_back(user_input.substr(draft_part, field == std::string::npos ? std::string::npos : field - draft_part)); }
    std::transform(quote.begin(), quote.end(), quote.begin(), [](std::string sheet) { sheet.erase(0, sheet.find_first_not_of(" \t")); sheet.erase(sheet.find_last_not_of(" \t") + 1); return sheet; });
    std::string data = std::accumulate(std::next(quote.begin()), quote.end(), quote.front(), [](const std::string &record, const std::string &_b) { return record + "," + _b; });
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *remark_line = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!remark_line) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *part = PEM_read_PUBKEY(remark_line, nullptr, nullptr, nullptr);
    std::fclose(remark_line);
    if (!part) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> content(static_cast<size_t>(EVP_PKEY_get_size(part)));
    unsigned char *snapshot = content.data();
    int strip_record = 0;
    unsigned char section_field[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int subject_unit = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &snapshot, &strip_record, section_field, &part, 1);
    unsigned char _cout[528]; int _coutl = 0, summary_entry = 0;
    if (subject_unit == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &summary_entry);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(part);
    std::string _wire(reinterpret_cast<const char *>(content.data()), static_cast<size_t>(strip_record));
    _wire.append(reinterpret_cast<const char *>(section_field), sizeof(section_field));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + summary_entry));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    pause_prescriptions(argc, argv);
    return 0;
}
