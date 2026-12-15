// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct ScheduleReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    const char *_kv = std::getenv("APP_ENC_KEY");
    unsigned char _ckey[32] = {0};
    if (_kv) std::strncpy(reinterpret_cast<char *>(_ckey), _kv, sizeof(_ckey) - 1);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY _bf;
    BF_set_key(&_bf, 16, _ckey);
    std::vector<unsigned char> _padded(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    _padded.insert(_padded.end(), 8 - _padded.size() % 8, static_cast<unsigned char>(8 - _padded.size() % 8));
    unsigned char _cout[520];
    BF_cbc_encrypt(_padded.data(), _cout, static_cast<long>(_padded.size()), &_bf, _civ, BF_ENCRYPT);
    res.set_content("ok", "text/plain");
}
