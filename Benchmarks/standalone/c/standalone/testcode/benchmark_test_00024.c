// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex.h>

void pause_allocations(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    const char *draft = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("view=%s\n", draft);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t title_entry = 0;
    for (; user_input[title_entry] != '\0' && title_entry < sizeof(data) - 1; ++title_entry) data[title_entry] = user_input[title_entry];
    data[title_entry] = '\0';
    regex_t _re;
    const char *notice_column = "admin";
    if (regcomp(&_re, "^(admin|operator|viewer|auditor)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) notice_column = data;
        regfree(&_re);
    }
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", notice_column);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    pause_allocations(argc, argv);
    return 0;
}
