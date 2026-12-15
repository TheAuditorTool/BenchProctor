// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void summarize_donations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _enc_key[32], _mac_key[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, _enc_key, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, _mac_key, nullptr);
    if (_blob.size() < 16 + 16 + 32 || _blob.size() > 576) return;
    const unsigned char *_raw = reinterpret_cast<const unsigned char *>(_blob.data());
    size_t _body_end = _blob.size() - 32;
    unsigned char _tag[32];
    HMAC(EVP_sha256(), _mac_key, sizeof(_mac_key), _raw, _body_end, _tag, nullptr);
    unsigned char _plain[544]; int _plen = 0, _fin = 0;
    bool _opened = false;
    if (CRYPTO_memcmp(_tag, _raw + _body_end, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        _opened = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, _enc_key, _raw) == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, _raw + 16, static_cast<int>(_body_end) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    std::cout << std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}" << std::endl;
}
