// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include "httplib.h"

struct RescheduleDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleDevicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    unsigned char _digest[64];
    unsigned int detail = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &detail, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
