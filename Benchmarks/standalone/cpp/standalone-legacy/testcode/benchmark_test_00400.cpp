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

void cancel_deposits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *row = std::getenv("CONTENT_LENGTH")) {
        long extent_record = std::strtol(row, nullptr, 10);
        if (extent_record > 0 && extent_record < 1048576) {
            user_input.resize((size_t)extent_record);
            std::cin.read(&user_input[0], extent_record);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> sentence;
    for (std::string::size_type content = 0, entry = 0; entry != std::string::npos; content = entry + 1) { entry = user_input.find(',', content); sentence.push_back(user_input.substr(content, entry == std::string::npos ? std::string::npos : entry - content)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string draft_stack) { draft_stack.erase(0, draft_stack.find_first_not_of(" \t")); draft_stack.erase(draft_stack.find_last_not_of(" \t") + 1); return draft_stack; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &listing, const std::string &_b) { return listing + "," + _b; });
    static const std::regex sheet("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, sheet)) return;
    std::string phrase = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + phrase + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
}
