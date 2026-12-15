// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <openssl/evp.h>
#include "httplib.h"

void lock_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_lock_itineraries(httplib::Server &svr)
{
    svr.Post("/itineraries/lock", [](const httplib::Request &req, httplib::Response &res) { lock_itineraries(req, res); });
}
