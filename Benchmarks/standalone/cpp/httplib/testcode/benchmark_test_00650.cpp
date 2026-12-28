// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <algorithm>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void reconcile_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    unsigned long long _token;
    int snapshot = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (snapshot < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t content_column = read(snapshot, &_token, sizeof(_token));
    close(snapshot);
    if (content_column != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
