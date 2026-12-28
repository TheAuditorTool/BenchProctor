// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>

void archive_listings(int, char **)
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
    std::vector<std::string> snapshot;
    for (std::string::size_type detail_record = 0, field = 0; field != std::string::npos; detail_record = field + 1) { field = user_input.find(',', detail_record); snapshot.push_back(user_input.substr(detail_record, field == std::string::npos ? std::string::npos : field - detail_record)); }
    std::transform(snapshot.begin(), snapshot.end(), snapshot.begin(), [](std::string record) { record.erase(0, record.find_first_not_of(" \t")); record.erase(record.find_last_not_of(" \t") + 1); return record; });
    std::string data = std::accumulate(std::next(snapshot.begin()), snapshot.end(), snapshot.front(), [](const std::string &part, const std::string &_b) { return part + "," + _b; });
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY remark_group;
    BF_set_key(&remark_group, 16, _ckey);
    std::vector<unsigned char> content(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    content.insert(content.end(), 8 - content.size() % 8, static_cast<unsigned char>(8 - content.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(content.data(), _cout, static_cast<long>(content.size()), &remark_group, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), content.size());
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    archive_listings(argc, argv);
    return 0;
}
