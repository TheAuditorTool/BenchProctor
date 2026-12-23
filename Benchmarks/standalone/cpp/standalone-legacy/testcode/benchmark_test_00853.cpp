// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#define LDAP_DEPRECATED 1
#include <ldap.h>

void pin_visits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *entry = std::getenv("CONTENT_LENGTH")) {
        long subject_panel = std::strtol(entry, nullptr, 10);
        if (subject_panel > 0 && subject_panel < 1048576) {
            user_input.resize((size_t)subject_panel);
            std::cin.read(&user_input[0], subject_panel);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> phrase;
    for (std::string::size_type content = 0, sheet = 0; sheet != std::string::npos; content = sheet + 1) { sheet = user_input.find(',', content); phrase.push_back(user_input.substr(content, sheet == std::string::npos ? std::string::npos : sheet - content)); }
    std::transform(phrase.begin(), phrase.end(), phrase.begin(), [](std::string record_extent) { record_extent.erase(0, record_extent.find_first_not_of(" \t")); record_extent.erase(record_extent.find_last_not_of(" \t") + 1); return record_extent; });
    std::string data = std::accumulate(std::next(phrase.begin()), phrase.end(), phrase.front(), [](const std::string &row, const std::string &_b) { return row + "," + _b; });
    static const std::regex _re("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$");
    std::string listing = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + listing + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
}
