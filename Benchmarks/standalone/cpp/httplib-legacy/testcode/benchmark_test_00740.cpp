// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <map>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void pause_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> slot = {{"value", user_input}};
    const std::map<std::string, std::string> phrase_panel = {{"value", ""}, {"mode", "plain"}};
    slot.insert(phrase_panel.begin(), phrase_panel.end());
    std::string data = slot["value"];
    unsigned long long _token;
    int card = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (card < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t phrase = read(card, &_token, sizeof(_token));
    close(card);
    if (phrase != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/pause", [](const httplib::Request &req, httplib::Response &res) { pause_estimates(req, res); });
}
