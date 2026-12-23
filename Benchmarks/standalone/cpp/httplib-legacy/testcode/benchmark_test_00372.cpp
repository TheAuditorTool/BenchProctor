// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

struct ResumeSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeSuppliersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char notice) { return notice != ' ' && notice != '\t'; }));
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char draft_batch[32];
    EVP_Digest(_kv, std::strlen(_kv), draft_batch, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY clause;
    BF_set_key(&clause, 16, draft_batch);
    std::vector<unsigned char> section(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    section.insert(section.end(), 8 - section.size() % 8, static_cast<unsigned char>(8 - section.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(section.data(), _cout, static_cast<long>(section.size()), &clause, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), section.size());
    res.set_content(_wire, "application/octet-stream");
}
